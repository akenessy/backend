import { Module } from "@nestjs/common";
import { UserRolesService } from "./userroles.service";
import { MongooseModule } from "@nestjs/mongoose";
import { UserRole, UserRoleSchema } from "./userroles.model";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: UserRole.name, schema: UserRoleSchema },
    ]),
  ],
  providers: [UserRolesService],
})
export class UserRolesModule {}
