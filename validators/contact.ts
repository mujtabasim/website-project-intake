import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: 'Name must be at least 2 characters.' })
    .max(100, { message: 'Name must not exceed 100 characters.' }),
  email: z
    .string()
    .min(1, { message: 'Email is required.' })
    .email({ message: 'Please enter a valid email address.' }),
  phone: z
    .string()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => {
        if (!val) return true;
        // Basic phone number validation format check (allows spaces, dashes, parentheses, plus sign, and digits)
        const phoneRegex = /^[\d\s()+-]{7,20}$/;
        return phoneRegex.test(val);
      },
      { message: 'Please enter a valid phone number.' }
    ),
  company: z
    .string()
    .min(2, { message: 'Company name must be at least 2 characters.' })
    .max(100, { message: 'Company name must not exceed 100 characters.' }),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(1000, { message: 'Message must not exceed 1000 characters.' }),
  captchaToken: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
