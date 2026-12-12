import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';
import Razorpay from 'razorpay';
import * as crypto from 'crypto';

@Injectable()
export class PaymentsService {
  private razorpay: Razorpay;

  constructor(private prisma: PrismaService, private config: ConfigService) {
    this.razorpay = new Razorpay({
      key_id: this.config.get<string>('RAZORPAY_KEY_ID') || 'rzp_test_dummy',
      key_secret: this.config.get<string>('RAZORPAY_KEY_SECRET') || 'dummy_secret',
    });
  }

  async createOrder(userId: string, planId: string) {
    const plan = await this.prisma.plan.findUnique({ where: { id: planId } });
    if (!plan || plan.price.toNumber() === 0) throw new BadRequestException('Invalid plan');

    const amountInPaise = Math.round(Number(plan.price) * 100);
    const order = await this.razorpay.orders.create({
      amount: amountInPaise, currency: plan.currency, receipt: `rcpt_${userId.substring(0, 8)}_${Date.now()}`,
    });

    await this.prisma.payment.create({
      data: { userId, planId: plan.id, razorpayOrderId: order.id, amount: amountInPaise, status: 'CREATED' },
    });

    return { orderId: order.id, amount: order.amount, currency: order.currency, keyId: this.config.get<string>('RAZORPAY_KEY_ID') };
  }

  async verifyPayment(userId: string, paymentId: string, orderId: string, signature: string) {
    const secret = this.config.get<string>('RAZORPAY_KEY_SECRET') || 'dummy_secret';
    const body = orderId + '|' + paymentId;
    const expectedSignature = crypto.createHmac('sha256', secret).update(body).digest('hex');
    
    if (expectedSignature !== signature) throw new BadRequestException('Invalid signature');

    const payment = await this.prisma.payment.findFirst({ where: { userId, razorpayOrderId: orderId } });
    if (!payment) throw new NotFoundException('Payment not found');

    return this.prisma.$transaction(async (tx) => {
      await tx.payment.update({ where: { id: payment.id }, data: { status: 'CAPTURED', razorpayPaymentId: paymentId } });
      await tx.subscription.updateMany({ where: { userId, status: 'ACTIVE' }, data: { status: 'CANCELLED', cancelledAt: new Date() } });

      const periodEnd = new Date();
      periodEnd.setMonth(periodEnd.getMonth() + 1);

      await tx.subscription.create({
        data: { userId, planId: payment.planId!, status: 'ACTIVE', currentPeriodEnd: periodEnd },
      });

      return { success: true };
    });
  }

  async getMySubscription(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } },
      include: { plan: true }
    });
    if (!sub) return { isPremium: false, subscription: null };
    return { isPremium: true, subscription: sub };
  }

  async cancelSubscription(userId: string) {
    const sub = await this.prisma.subscription.findFirst({
      where: { userId, status: 'ACTIVE' }
    });
    if (!sub) throw new NotFoundException('No active subscription found');

    return this.prisma.subscription.update({
      where: { id: sub.id },
      data: { status: 'CANCELLED', cancelledAt: new Date() }
    });
  }
}
