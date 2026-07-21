import { NextResponse } from 'next/server';
import { contactFormSchema } from '@/validators';
import { sendContactEmail } from '@/lib/mail';
import { prisma } from '@/lib/db';
import { rateLimit } from '@/lib/limiter';
import { verifyTurnstileToken } from '@/lib/captcha';
import { ZodError } from 'zod';

export async function POST(req: Request) {
  // 1. Get client IP and check Rate Limiting
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 
             req.headers.get('x-real-ip') || 
             '127.0.0.1';
             
  const limitResult = await rateLimit(ip);
  
  const headers = {
    'X-RateLimit-Limit': String(limitResult.limit),
    'X-RateLimit-Remaining': String(limitResult.remaining),
    'X-RateLimit-Reset': String(limitResult.reset),
  };

  if (!limitResult.success) {
    return NextResponse.json(
      { error: 'Rate limit exceeded. Maximum 3 contact submissions per hour.' },
      { status: 429, headers }
    );
  }

  try {
    // 2. Validate JSON Request Body
    const contentType = req.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return NextResponse.json(
        { error: 'Invalid content type. Expected application/json.' },
        { status: 400, headers }
      );
    }

    const body = await req.json();

    // 3. CAPTCHA / Turnstile token verification
    if (body.captchaToken !== undefined) {
      const captchaResult = await verifyTurnstileToken(body.captchaToken, ip);
      if (!captchaResult.success) {
        return NextResponse.json(
          { error: captchaResult.error || 'CAPTCHA validation failed.' },
          { status: 400, headers }
        );
      }
    }

    // 4. Validate payload with Zod Schema
    const validatedData = contactFormSchema.parse(body);

    // 5. Parse Name into First Name & Last Name
    const nameParts = validatedData.name.trim().split(/\s+/);
    const firstName = nameParts[0] || '';
    const lastName = nameParts.slice(1).join(' ') || '';

    // 6. Persist Lead in Database (Prisma)
    let leadId = 'mock-lead-id';
    let dbSuccess = false;

    try {
      const createdLead = await prisma.lead.create({
        data: {
          firstName,
          lastName,
          email: validatedData.email,
          company: validatedData.company,
          message: validatedData.message,
          status: 'NEW',
        },
      });
      leadId = createdLead.id;
      dbSuccess = true;
    } catch (dbError) {
      console.error('Database lead insertion failed:', dbError);
      
      // If DATABASE_URL is configured, database failure should be treated as critical error
      if (process.env.DATABASE_URL) {
        return NextResponse.json(
          { error: 'Failed to record lead. Please try again later.' },
          { status: 500, headers }
        );
      }
      
      console.warn('--- DATABASE IS OFFLINE/UNCONFIGURED: CONTINUING WITHOUT SAVING DB RECORD ---');
    }

    // 7. Send Email Notification
    let emailSuccess = false;
    let emailMode: 'smtp' | 'mock' = 'mock';

    try {
      const emailResult = await sendContactEmail(validatedData);
      emailSuccess = true;
      emailMode = emailResult.mode;
    } catch (emailError) {
      console.error('Email notification dispatch failed:', emailError);
      // Since database persistence succeeded (if configured), we do NOT fail the client request.
      // The lead is safely stored in the CRM/Database.
    }

    return NextResponse.json(
      {
        success: true,
        message: emailSuccess 
          ? 'Thank you for your message. We will get back to you shortly.' 
          : 'Thank you. Your message has been saved. We will review it shortly.',
        leadId,
        dbSaved: dbSuccess,
        emailSent: emailSuccess,
        mode: emailMode,
      },
      { status: 200, headers }
    );

  } catch (error) {
    if (error instanceof ZodError) {
      const formattedErrors = error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      return NextResponse.json(
        { error: 'Validation failed', details: formattedErrors },
        { status: 400, headers }
      );
    }

    console.error('General Contact Route Error:', error);
    return NextResponse.json(
      { error: 'An internal error occurred while processing your request.' },
      { status: 500, headers }
    );
  }
}
