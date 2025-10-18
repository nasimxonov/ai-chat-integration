import { Injectable } from '@nestjs/common';
import axios from 'axios';
import { Role } from '@prisma/client';
import { PrismaService } from 'src/core/database/prisma.service';

@Injectable()
export class ChatService {
  private readonly apiKey = process.env.GROQ_API_KEY;
  private readonly apiUrl = 'https://api.groq.com/openai/v1/chat/completions';

  constructor(private readonly prisma: PrismaService) {}

  async getOrCreateUser(userId: number): Promise<void> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      await this.prisma.user.create({
        data: {
          id: userId,
          username: `user_${userId}`,
        },
      });
    }
  }

  async chat(userId: number, messages: { role: Role; content: string }[]) {
    await this.getOrCreateUser(userId);

    const response = await axios.post(
      this.apiUrl,
      {
        model: 'llama-3.3-70b-versatile',
        messages,
      },
      {
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const aiReply: string = response.data.choices[0].message.content;

    await this.prisma.message.create({
      data: {
        userId,
        role: 'assistant',
        content: aiReply,
      },
    });

    return aiReply;
  }

  async saveUserMessage(userId: number, role: Role, content: string) {
    await this.getOrCreateUser(userId);

    await this.prisma.message.create({
      data: {
        userId,
        role,
        content,
      },
    });
  }

  async getLastMessages(userId: number, limit = 10) {
    return this.prisma.message.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      take: limit,
    });
  }
}
