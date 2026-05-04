import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { TasksDto } from './dto/tasks.dto';
import { isObject } from 'class-validator';

@Injectable()
export class TasksService {
  // Пустышка для возврата
  dummyTasks = [
    {
      id: 0,
      title: 'Купить молоко',
      description: '2 литра',
      status: 'new',
    },
    {
      id: 1,
      title: 'Купить хлеб',
      description: '1 буханка',
      status: 'new',
    },
  ];

  // Возврат тасков
  getTasks() {
    return this.dummyTasks;
  }

  // Возврат одного таска через параметр id
  getTaskById(id: number) {
    const foundTask = this.dummyTasks[id];
    const isFoundTaskObject = isObject(foundTask);
    if (isFoundTaskObject) {
      return foundTask;
    } else {
      throw new HttpException('Not Found', HttpStatus.NOT_FOUND);
    }
  }

  // Сохранение таска по шаблону DTO, возврат таска с id
  postTask(body: TasksDto) {
    const { title, description, status } = body;
    const newId = this.dummyTasks.length;
    this.dummyTasks.push({
      id: newId,
      title: title,
      description: description,
      status: status,
    });
    return this.dummyTasks[newId];
  }
}
