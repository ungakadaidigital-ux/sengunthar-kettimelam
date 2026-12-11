import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsUUID, IsString } from 'class-validator';

class CreateOrderDto { @IsUUID() planId!: string; }
class VerifyPaymentDto { @IsString() paymentId!: string; @IsString() orderId!: string; @IsString() signature!: string; }

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private payments: PaymentsService) {}

  @Get('subscription')
  getMySubscription(@CurrentUser('id') userId: string) {
    return this.payments.getMySubscription(userId);
  }

  @Post('cancel-subscription')
  cancelSubscription(@CurrentUser('id') userId: string) {
    return this.payments.cancelSubscription(userId);
  }

  @Post('create-order')
  createOrder(@CurrentUser('id') userId: string, @Body() dto: CreateOrderDto) {
    return this.payments.createOrder(userId, dto.planId);
  }

  @Post('verify')
  verifyPayment(@CurrentUser('id') userId: string, @Body() dto: VerifyPaymentDto) {
    return this.payments.verifyPayment(userId, dto.paymentId, dto.orderId, dto.signature);
  }
}
