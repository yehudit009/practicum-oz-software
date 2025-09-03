import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit {
  async onModuleInit(): Promise<void> {
    try {
      await this.$connect();
      console.log('✅ Connected to database');
    } catch (err: unknown) {
      if (err instanceof Error) {
        console.error('❌ Failed to connect to database:', err.message);
      } else {
        console.error('❌ Failed to connect to database:', err);
      }
    }
  }
}
