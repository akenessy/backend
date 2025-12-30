import { Types } from "mongoose";
import { ApiProperty } from "@nestjs/swagger";
import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type UserRoleDocument = UserRole & Document;

@Schema()
export class UserRole {
  @ApiProperty({
    example: "13123dsdf...",
    description: "ID Пользователя",
  })
  @Prop({ type: Types.ObjectId, ref: "User", required: true })
  user: Types.ObjectId;

  @ApiProperty({ example: "s6d7f5ds...", description: "ID Роли" })
  @Prop({ type: Types.ObjectId, ref: "Role" })
  role: Types.ObjectId;

  @ApiProperty({ example: "19.10.2025", description: "Дата назначения" })
  @Prop({ default: Date.now })
  assignedAt: Date;
}

export const UserRoleSchema = SchemaFactory.createForClass(UserRole);
