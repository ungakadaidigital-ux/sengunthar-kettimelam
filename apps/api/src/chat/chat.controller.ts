import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ChatService } from './chat.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

class SendMessageDto {
  @IsUUID() receiverId!: string;
  @IsString() @IsNotEmpty() content!: string;
}

@Controller('chat')
@UseGuards(JwtAuthGuard)
export class ChatController {
  constructor(private chat: ChatService) {}

  @Get('contacts')
  getContacts(@CurrentUser('id') userId: string) {
    return this.chat.getChatContacts(userId);
  }

  @Get('messages/:otherUserId')
  getMessages(@CurrentUser('id') userId: string, @Param('otherUserId') otherUserId: string) {
    return this.chat.getMessages(userId, otherUserId);
  }

  @Post('send')
  sendMessage(@CurrentUser('id') userId: string, @Body() dto: SendMessageDto) {
    return this.chat.sendMessage(userId, dto.receiverId, dto.content);
  }
}
