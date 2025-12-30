import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ApiProperty } from "@nestjs/swagger";

export type RoleDocument = Role & Document;

@Schema()
export class Role {
  @ApiProperty({
    example: "ADMIN",
    description: "Роль пользователя",
  })
  @Prop({ unique: true, required: true })
  value: string;

  @ApiProperty({ example: "Администратор", description: "Описание роли" })
  @Prop({ required: true })
  descripton: string;
}

export const RoleSchema = SchemaFactory.createForClass(Role);
