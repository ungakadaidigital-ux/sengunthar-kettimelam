import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

export class SmsDeliveryError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = 'SmsDeliveryError';
  }
}

const SMS_TIMEOUT_MS = 10_000;

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length <= 4) return '****';
  return `${'*'.repeat(Math.max(0, digits.length - 4))}${digits.slice(-4)}`;
}

@Injectable()
export class GatewayService {
  private readonly logger = new Logger(GatewayService.name);

  constructor(private config: ConfigService) {}

  async sendSMS(phone: string, message: string, otp?: string): Promise<void> {
    const authKey = this.config.get<string>('MSG91_AUTH_KEY');
    const templateId = this.config.get<string>('MSG91_OTP_TEMPLATE_ID');

    if (!authKey || !templateId) {
      throw new SmsDeliveryError('SMS_NOT_CONFIGURED');
    }

    const otpValue = otp ?? message.match(/\d{6}/)?.[0] ?? '';
    if (!otpValue) {
      throw new SmsDeliveryError('SMS_PROVIDER_ERROR');
    }

    const url = new URL('https://control.msg91.com/api/v5/otp');
    url.searchParams.set('template_id', templateId);
    url.searchParams.set('mobile', `91${phone.replace(/^\+91/, '')}`);
    url.searchParams.set('authkey', authKey);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), SMS_TIMEOUT_MS);

    try {
      const res = await fetch(url.toString(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ otp: otpValue }),
        signal: controller.signal,
      });

      let body: any = null;
      try {
        body = await res.json();
      } catch {
        body = null;
      }

      if (!res.ok || body?.type !== 'success') {
        this.logger.error(
          `MSG91 rejected OTP SMS for ${maskPhone(phone)} (status ${res.status})`,
        );
        throw new SmsDeliveryError('SMS_PROVIDER_REJECTED');
      }
    } catch (err) {
      if (err instanceof SmsDeliveryError) throw err;
      this.logger.error(`MSG91 OTP SMS failed for ${maskPhone(phone)}`);
      throw new SmsDeliveryError('SMS_PROVIDER_ERROR');
    } finally {
      clearTimeout(timeout);
    }
  }

  async sendEmail(to: string, subject: string, html: string): Promise<void> {
    const apiKey = this.config.get<string>('RESEND_API_KEY');

    if (!apiKey || process.env.NODE_ENV !== 'production') {
      this.logger.log(`[DEV EMAIL] → ${to} | Subject: ${subject}`);
      return;
    }

    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Sengunthar Kettimelam <noreply@senguntharkettimelam.com>',
          to,
          subject,
          html,
        }),
      });

      if (!res.ok) {
        this.logger.error(`Resend Error: ${await res.text()}`);
      }
    } catch (e) {
      this.logger.error('Failed to send Email', e);
    }
  }
}
