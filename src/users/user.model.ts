import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";
import { Types } from "mongoose";

export type UserDocument = User & Document;

@Schema()
export class User {
  @ApiProperty({
    example: "test@example.com",
    description: "Почта пользователя",
  })
  @Prop({ unique: true, required: true })
  email: string;

  @ApiProperty({ example: "1234", description: "Пароль пользователя" })
  @Prop({ required: true })
  password: string;

  @ApiProperty({ example: "false", description: "Статус бана" })
  @Prop({ default: false })
  banned: boolean;

  @ApiProperty({ example: "За спам в отзывах", description: "Причина бана" })
  @Prop()
  banReason: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
