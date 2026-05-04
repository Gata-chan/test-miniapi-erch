import {
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksDto } from './dto/tasks.dto';
import { isNumber } from 'class-validator';

@Controller('/tasks')
export class TasksController {
  constructor(private readonly taskService: TasksService) {}

  @Get()
  getTasks(): object {
    return this.taskService.getTasks();
  }
  @Get('/:id')
  getTaskById(@Param('id') id: number): object {
    if (!isNumber(id)) {
      throw new HttpException(
        'Provided id is not valid',
        HttpStatus.BAD_REQUEST,
      );
    }
    return this.taskService.getTaskById(id);
  }
  @Post()
  postTasks(@Body() tasksDto: TasksDto): object {
    return this.taskService.postTask(tasksDto);
  }
}
