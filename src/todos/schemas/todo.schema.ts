import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type TodoDocument = HydratedDocument<Todo>;
@Schema({ timestamps: true })
export class Todo {
  @Prop({ required: true })
  title!: string;

  @Prop()
  description?: string;

  @Prop({ required: true , default: false })
  status!: boolean;

  @Prop({type: Object})
  createBy?: {
    id: string;
    email: string;
  }
}
export const TodoSchema = SchemaFactory.createForClass(Todo);
