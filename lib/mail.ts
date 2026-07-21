import nodemailer from 'nodemailer';

interface SendContactEmailArgs {
  name: string;
  email: string;
  phone?: string;
  company: string;
  message: string;
}

export async function sendContactEmail(data: SendContactEmailArgs): Promise<{ success: boolean; mode: 'smtp' | 'mock'; messageId?: string }> {
  const recipient = process.env.CONTACT_EMAIL_RECIPIENT || 'dana.swanson@nexus.com';
  const sender = process.env.CONTACT_EMAIL_SENDER || 'noreply@nexus.com';

  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>New Contact Inquiry - Nexus</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f8fafc;
            color: #1e293b;
            padding: 24px;
            margin: 0;
          }
          .container {
            max-width: 600px;
            background-color: #ffffff;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
          }
          .header {
            background-color: #0f172a;
            color: #ffffff;
            padding: 32px 24px;
            text-align: center;
          }
          .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 700;
            letter-spacing: -0.025em;
          }
          .header p {
            margin: 8px 0 0 0;
            font-size: 14px;
            color: #94a3b8;
          }
          .content {
            padding: 32px 24px;
          }
          .field-group {
            margin-bottom: 20px;
            border-bottom: 1px solid #f1f5f9;
            padding-bottom: 16px;
          }
          .field-group:last-child {
            margin-bottom: 0;
            border-bottom: none;
            padding-bottom: 0;
          }
          .field-label {
            font-size: 12px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #64748b;
            margin-bottom: 6px;
          }
          .field-value {
            font-size: 16px;
            color: #0f172a;
            line-height: 1.5;
          }
          .footer {
            background-color: #f8fafc;
            border-top: 1px solid #e2e8f0;
            padding: 16px 24px;
            font-size: 12px;
            color: #64748b;
            text-align: center;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>New Client Inquiry</h1>
            <p>Nexus Corporate Website — Contact Form Submission</p>
          </div>
          <div class="content">
            <div class="field-group">
              <div class="field-label">Name</div>
              <div class="field-value">${escapeHtml(data.name)}</div>
            </div>
            <div class="field-group">
              <div class="field-label">Company</div>
              <div class="field-value">${escapeHtml(data.company)}</div>
            </div>
            <div class="field-group">
              <div class="field-label">Email Address</div>
              <div class="field-value"><a href="mailto:${data.email}" style="color: #1e40af; text-decoration: none;">${escapeHtml(data.email)}</a></div>
            </div>
            <div class="field-group">
              <div class="field-label">Phone Number</div>
              <div class="field-value">${data.phone ? escapeHtml(data.phone) : '<em>Not provided</em>'}</div>
            </div>
            <div class="field-group">
              <div class="field-label">Message / Inquiry Details</div>
              <div class="field-value" style="white-space: pre-wrap;">${escapeHtml(data.message)}</div>
            </div>
          </div>
          <div class="footer">
            This inquiry was securely processed and sent to Dana Swanson (CEO).
          </div>
        </div>
      </body>
    </html>
  `;

  // If SMTP variables are missing, fall back to mock logging
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass) {
    console.warn('--- SMTP CONFIGURATION MISSING ---');
    console.log(`Email details:
    To: ${recipient}
    From: ${sender}
    Subject: New Contact Inquiry: ${data.name} from ${data.company}
    Content (Plain): Name: ${data.name}, Email: ${data.email}, Phone: ${data.phone || 'N/A'}, Company: ${data.company}, Message: ${data.message}
    `);
    console.warn('-----------------------------------');
    return { success: true, mode: 'mock' };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: parseInt(smtpPort, 10),
      secure: parseInt(smtpPort, 10) === 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const info = await transporter.sendMail({
      from: `"${data.name} via Nexus" <${sender}>`,
      to: recipient,
      subject: `[New Inquiry] ${data.company} - ${data.name}`,
      text: `New Client Inquiry:\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || 'N/A'}\nCompany: ${data.company}\nMessage: ${data.message}`,
      html: htmlContent,
    });

    return { success: true, mode: 'smtp', messageId: info.messageId };
  } catch (error) {
    console.error('Failed to send email via SMTP:', error);
    // Even if SMTP fails, let's log the email to prevent absolute loss of client information
    console.error(`Inquiry Backup Log: Name: ${data.name}, Email: ${data.email}, Phone: ${data.phone}, Company: ${data.company}, Message: ${data.message}`);
    throw error;
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
