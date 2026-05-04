import { TasksModule } from './tasks/tasks.module';
import { TasksController } from './tasks/tasks.controller';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksService } from './tasks/tasks.service';

@Module({
  imports: [TasksModule],
  controllers: [TasksController, AppController],
  providers: [AppService, TasksService],
})
export class AppModule {}
