import { Module } from '@nestjs/common';
import { ChatModule } from './modules/chat/chat.module';
import { CoreModule } from './core/core.module';

@Module({
  imports: [ChatModule, CoreModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
