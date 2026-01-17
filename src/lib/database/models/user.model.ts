import { model, models, Schema } from "mongoose";

const UserSchema = new Schema({
  clerkId: {
    type: String,
    required: true,
    unique: true,
  },
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  username: {
    type: String,
  },
  emailAddress: {
    type: String,
    unique: true,
  },
  photoProfile: {
    type: String,
  },
  creditBalance: {
    type: Number,
    default: 5,
  },
});

const UserModel = models?.User || model("User", UserSchema);

export default UserModel;
