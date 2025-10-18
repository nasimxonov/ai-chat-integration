import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ChatService } from './chat.service';
import { Role } from '@prisma/client';

@Controller('chat')
export class ChatController {
  constructor(private readonly chatService: ChatService) {}

  @Post()
  async chat(
    @Body()
    body: {
      userId: number;
      messages: {
        role: Role;
        content: string;
      }[];
    },
  ) {
    for (const message of body.messages) {
      if (message.role === 'user') {
        await this.chatService.saveUserMessage(
          body.userId,
          message.role,
          message.content,
        );
      }
    }

    const aiReply = await this.chatService.chat(body.userId, body.messages);

    return {
      reply: aiReply,
    };
  }

  @Get('history')
  async getChatHistory(
    @Query('userId') userIdRaw: string,
    @Query('limit') limitRaw?: string,
  ) {
    const userId = parseInt(userIdRaw, 10);
    const limit = limitRaw ? parseInt(limitRaw, 10) : 10;

    if (isNaN(userId)) {
      throw new Error('UserId invalid');
    }

    const history = await this.chatService.getLastMessages(userId, limit);
    return { messages: history };
  }
}
