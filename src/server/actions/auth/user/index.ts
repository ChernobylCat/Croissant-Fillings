import UserModel from "@/lib/database/models/user.model";
import { connectToMongoDatabase } from "@/lib/database/mongoose";
import { errorHandler } from "@/lib/utils";

export const createUser = async (user: CreateUserParams) => {
  try {
    await connectToMongoDatabase();

    console.log("Createeeeeeeeeee Userrrrrrrrrrrrr: ", user);

    const newUser = await UserModel.create(user);

    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    errorHandler(error);
  }
};
