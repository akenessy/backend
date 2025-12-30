import { ApiProperty } from "@nestjs/swagger";

export class UserRoleDto {
  @ApiProperty({
    example: "13123dsdf...",
    description: "ID Пользователя",
  })
  readonly userId: string;

  @ApiProperty({ example: "s6d7f5ds...", description: "ID Роли" })
  readonly roleId: string;
}
