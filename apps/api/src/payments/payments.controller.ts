import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsUUID } from 'class-validator';

class CreateOrderDto {
  @IsUUID() planId!: string;
}

class VerifyDto {
  @IsUUID() orderId!: string;
  @IsUUID() paymentId!: string; // In real Razorpay, this is a string like 'pay_...', but keeping UUID for mock
}

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private payments: PaymentsService) {}

  @Post('create-order')
  createOrder(@CurrentUser('id') userId: string, @Body() dto: CreateOrderDto) {
    return this.payments.createOrder(userId, dto.planId);
  }

  @Post('verify')
  verify(@CurrentUser('id') userId: string, @Body() dto: VerifyDto) {
    return this.payments.verifyPayment(userId, dto.paymentId, dto.orderId);
  }
}
