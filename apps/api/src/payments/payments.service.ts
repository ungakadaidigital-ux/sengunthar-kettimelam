import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

// குறிப்பு: உண்மையான ரேஸர்பே SDK-ஐ இங்கே இணைக்க வேண்டும்.
// தற்போது Dummy Mock செய்யப்பட்டுள்ளது.
@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService, private config: ConfigService) {}

  async createOrder(userId: string, planId: string) {
    const plan = await this.prisma.plan.findUnique({ where: { id: planId } });
    if (!plan || plan.price.toNumber() === 0) {
      throw new BadRequestException('Invalid paid plan');
    }

    // 1. Create a Razorpay Order (Mock)
    const mockOrderId = `order_${Date.now()}`;

    // 2. Save Payment record
    const payment = await this.prisma.payment.create({
      data: {
        userId,
        planId: plan.id,
        razorpayOrderId: mockOrderId,
        amount: plan.price,
        status: 'CREATED',
      },
    });

    return {
      orderId: mockOrderId,
      amount: plan.price,
      currency: plan.currency,
      keyId: 'rzp_test_mockkey',
    };
  }

  async verifyPayment(userId: string, paymentId: string, orderId: string) {
    const payment = await this.prisma.payment.findFirst({
      where: { userId, razorpayOrderId: orderId },
    });
    if (!payment) throw new BadRequestException('Payment not found');

    // 1. Verify Signature with Razorpay API (Mock verification here)
    
    // 2. Update Payment to CAPTURED
    await this.prisma.$transaction(async (tx) => {
      await tx.payment.update({
        where: { id: payment.id },
        data: { status: 'CAPTURED', razorpayPaymentId: paymentId },
      });

      // 3. Create Subscription (1 Month)
      const periodEnd = new Date();
      periodEnd.setMonth(periodEnd.getMonth() + 1);

      await tx.subscription.create({
        data: {
          userId,
          planId: payment.planId!,
          status: 'ACTIVE',
          currentPeriodEnd: periodEnd,
        },
      });
    });

    return { success: true, message: 'Premium Activated' };
  }
}
