interface TurnstileResponse {
  success: boolean;
  'error-codes'?: string[];
  challenge_ts?: string;
  hostname?: string;
}

export async function verifyTurnstileToken(token: string, ip?: string): Promise<{ success: boolean; error?: string }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY;

  if (!secretKey) {
    console.warn('--- TURNSTILE_SECRET_KEY IS MISSING: CAPTCHA VERIFICATION MOCKED AS SUCCESS ---');
    return { success: true };
  }

  if (!token) {
    return { success: false, error: 'Captcha token is required.' };
  }

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secretKey);
    formData.append('response', token);
    if (ip) {
      formData.append('remoteip', ip);
    }

    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    if (!response.ok) {
      return { success: false, error: `Cloudflare Turnstile server responded with status: ${response.status}` };
    }

    const result = (await response.json()) as TurnstileResponse;
    
    if (result.success) {
      return { success: true };
    } else {
      const errors = result['error-codes']?.join(', ') || 'unknown_error';
      return { success: false, error: `Captcha validation failed: ${errors}` };
    }
  } catch (error) {
    console.error('Turnstile Verification Error:', error);
    return { success: false, error: 'Failed to verify captcha due to an internal network error.' };
  }
}
