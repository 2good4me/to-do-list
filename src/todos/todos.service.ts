import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { IUser } from 'src/users/user.interface';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Todo } from './schemas/todo.schema';

@Injectable()
export class TodosService {
  constructor(@InjectModel(Todo.name) private readonly todoModel: Model<Todo>) {}
  async create(createTodoDto: CreateTodoDto, user: IUser) {
    const {title, description} = createTodoDto;
    const todo = await this.todoModel.create({title, description, createBy: {id: user.userId, email: user.email}});
    return todo;
  }

  async findAll(id: string) {
    const user = await this.todoModel.find({"createBy.id": id});
    return user;
  }

  findOne(id: number) {
    return `This action returns a #${id} todo`;
  }

  update(id: number, updateTodoDto: UpdateTodoDto) {
    return `This action updates a #${id} todo`;
  }

  remove(id: number) {
    return `This action removes a #${id} todo`;
  }
}
