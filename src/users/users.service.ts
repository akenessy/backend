import { Injectable } from "@nestjs/common";
import { User, UserDocument } from "./user.model";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { CreateUserDto } from "./dto/create-user-dto";

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: typeof Model<UserDocument>
  ) {}

  async createUser(dto: CreateUserDto) {
    const user = await this.userModel.create(dto);
    return user;
  }

  async getAllUser() {
    const users = await this.userModel.find();
    return users;
  }
}
