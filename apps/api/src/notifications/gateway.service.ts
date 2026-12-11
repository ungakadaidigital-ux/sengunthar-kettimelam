import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GatewayService {
  private readonly logger = new Logger(GatewayService.name);

  constructor(private config: ConfigService) {}

  async sendSMS(phone: string, message: string) {
    const authKey = this.config.get<string>('MSG91_AUTH_KEY');
    const templateId = this.config.get<string>('MSG91_OTP_TEMPLATE_ID');

    if (!authKey || this.config.get('NODE_ENV') !== 'production') {
      this.logger.log(`[DEV SMS] → ${phone}: ${message}`);
      return;
    }

    const otp = message.match(/\d{6}/)?.[0] || '';
    const params = new URLSearchParams({
      template_id: templateId!,
      mobile: `91${phone.replace(/^\+91/, '')}`,
      otp,
      authkey: authKey,
    });

    try {
      const res = await fetch(`https://control.msg91.com/api/v5/otp?${params}`, { method: 'POST' });
      if (!res.ok) this.logger.error(`MSG91 Error: ${res.status}`);
    } catch (e) {
      this.logger.error('Failed to send SMS', e);
    }
  }

  async sendEmail(to: string, subject: string, html: string) {
    const apiKey = this.config.get<string>('RESEND_API_KEY');

    if (!apiKey || this.config.get('NODE_ENV') !== 'production') {
      this.logger.log(`[DEV EMAIL] → ${to} | Subject: ${subject}`);
      return;
    }

    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Sengunthar Kettimelam <noreply@senguntharkettimelam.com>',
          to,
          subject,
          html,
        }),
      });
      if (!res.ok) this.logger.error(`Resend Error: ${await res.text()}`);
    } catch (e) {
      this.logger.error('Failed to send Email', e);
    }
  }
}
