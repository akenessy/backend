import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { UserRole, UserRoleDocument } from "./userroles.model";
import { Model } from "mongoose";

@Injectable()
export class UserRolesService {
  constructor(
    @InjectModel(UserRole.name) private userRoleModel: Model<UserRoleDocument>
  ) {}

  async assignRole(userId: string, roleId: string) {
    return this.userRoleModel.create({ user: userId, role: roleId });
  }
  async getUserRoles(userId: string) {
    return this.userRoleModel.find({ user: userId }).populate("role");
  }
}
