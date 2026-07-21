'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormData } from '@/validators/contact';
import { Loader2, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const widgetIdRef = React.useRef<string | null>(null);

  React.useEffect(() => {
    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA';
    
    if (typeof window !== 'undefined') {
      (window as any).onloadTurnstileCallback = () => {
        if ((window as any).turnstile && !widgetIdRef.current) {
          try {
            widgetIdRef.current = (window as any).turnstile.render('#turnstile-container', {
              sitekey: siteKey,
              callback: (token: string) => {
                setCaptchaToken(token);
              },
              'expired-callback': () => {
                setCaptchaToken(null);
              },
              'error-callback': () => {
                setCaptchaToken(null);
              }
            });
          } catch (e) {
            console.error('Failed to render Turnstile:', e);
          }
        }
      };

      if (!(window as any).turnstile) {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onloadTurnstileCallback';
        script.async = true;
        script.defer = true;
        document.body.appendChild(script);
      } else {
        try {
          if (!widgetIdRef.current) {
            widgetIdRef.current = (window as any).turnstile.render('#turnstile-container', {
              sitekey: siteKey,
              callback: (token: string) => {
                setCaptchaToken(token);
              },
              'expired-callback': () => {
                setCaptchaToken(null);
              },
            });
          }
        } catch (e) {
          // ignore
        }
      }
    }

    return () => {
      if (widgetIdRef.current && (window as any).turnstile) {
        try {
          (window as any).turnstile.remove(widgetIdRef.current);
        } catch (e) {
          // ignore
        }
        widgetIdRef.current = null;
      }
    };
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const payload = { ...data, captchaToken };
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Something went wrong. Please try again.');
      }

      setIsSuccess(true);
      reset();
      setCaptchaToken(null);
      // Reset Turnstile widget if present
      if (widgetIdRef.current && (window as any).turnstile) {
        try {
          (window as any).turnstile.reset(widgetIdRef.current);
        } catch (e) {
          // ignore
        }
      }
    } catch (err: any) {
      console.error('Contact Form Submit Error:', err);
      setSubmitError(err.message || 'Failed to submit form. Please check your network and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="bg-white border border-slate-200 p-8 rounded-2xl shadow-sm text-center max-w-xl mx-auto animate-in fade-in zoom-in-95 duration-300">
        <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 mb-6">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent Successfully</h3>
        <p className="text-slate-600 text-sm md:text-base mb-6 leading-relaxed">
          Thank you for reaching out to Nexus Advisory. Your inquiry has been forwarded to Dana Swanson (CEO). Our team will review it and follow up within 24 business hours.
        </p>
        <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl mb-6 flex flex-col items-center justify-between sm:flex-row text-left gap-4">
          <div>
            <h4 className="font-semibold text-slate-900 text-sm">Want to skip the wait?</h4>
            <p className="text-xs text-slate-500 mt-0.5">Book a discovery meeting directly on our calendar.</p>
          </div>
          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors w-full sm:w-auto"
          >
            Book Now <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <button
          onClick={() => setIsSuccess(false)}
          className="text-slate-500 hover:text-slate-900 text-xs font-medium underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl mx-auto bg-white p-6 md:p-8 border border-slate-200 rounded-2xl shadow-xs">
      {submitError && (
        <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-xl flex items-start gap-3 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
          <div>
            <span className="font-semibold">Submission Failed:</span> {submitError}
          </div>
        </div>
      )}

      {/* Name Input */}
      <div>
        <label htmlFor="name" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Full Name <span className="text-slate-400">*</span>
        </label>
        <input
          id="name"
          type="text"
          placeholder="e.g. Dana Swanson"
          {...register('name')}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-900 transition-all ${
            errors.name ? 'border-amber-400 focus:ring-amber-200' : 'border-slate-200'
          }`}
        />
        {errors.name && (
          <p className="mt-1.5 text-xs text-amber-600 font-medium">{errors.name.message}</p>
        )}
      </div>

      {/* Company Input */}
      <div>
        <label htmlFor="company" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Company Name <span className="text-slate-400">*</span>
        </label>
        <input
          id="company"
          type="text"
          placeholder="e.g. Nexus Advisory"
          {...register('company')}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-900 transition-all ${
            errors.company ? 'border-amber-400 focus:ring-amber-200' : 'border-slate-200'
          }`}
        />
        {errors.company && (
          <p className="mt-1.5 text-xs text-amber-600 font-medium">{errors.company.message}</p>
        )}
      </div>

      {/* Email Input */}
      <div>
        <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Email Address <span className="text-slate-400">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="you@company.com"
          {...register('email')}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-900 transition-all ${
            errors.email ? 'border-amber-400 focus:ring-amber-200' : 'border-slate-200'
          }`}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-amber-600 font-medium">{errors.email.message}</p>
        )}
      </div>

      {/* Phone Input */}
      <div>
        <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Phone Number <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <input
          id="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          {...register('phone')}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-900 transition-all ${
            errors.phone ? 'border-amber-400 focus:ring-amber-200' : 'border-slate-200'
          }`}
        />
        {errors.phone && (
          <p className="mt-1.5 text-xs text-amber-600 font-medium">{errors.phone.message}</p>
        )}
      </div>

      {/* Message Input */}
      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
          Message / Inquiry <span className="text-slate-400">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Briefly describe your lending needs or cash management inquiry..."
          {...register('message')}
          className={`w-full px-4 py-2.5 border rounded-lg text-sm bg-slate-50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-slate-900 transition-all resize-y ${
            errors.message ? 'border-amber-400 focus:ring-amber-200' : 'border-slate-200'
          }`}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-amber-600 font-medium">{errors.message.message}</p>
        )}
      </div>

      {/* CAPTCHA Spam Protection */}
      <div className="flex justify-center my-2">
        <div id="turnstile-container"></div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 py-3 px-4 border border-transparent rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors disabled:opacity-55 disabled:cursor-not-allowed cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" /> Submitting...
          </>
        ) : (
          'Send Inquiry'
        )}
      </button>
    </form>
  );
}
