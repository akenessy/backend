import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";
import { UsersModule } from "./users/users.module";
import { ConfigModule } from "@nestjs/config";
import { RolesModule } from "./roles/roles.module";
import { UserRolesModule } from "./userroles/userroles.module";

@Module({
  controllers: [],
  providers: [],
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.${process.env.NODE_ENV}.env`,
      isGlobal: true,
    }),

    MongooseModule.forRoot(process.env.CONNECTION_STRING!),
    UsersModule,
    RolesModule,
    UserRolesModule,
  ],
})
export class AppModule {}
