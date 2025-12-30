import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({
    example: "test@example.com",
    description: "Почта пользователя",
  })
  readonly email: string;

  @ApiProperty({ example: "1234", description: "Пароль пользователя" })
  readonly password: string;
}
