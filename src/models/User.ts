import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  age: number;
  role: "admin" | "user" | "moderator";
  isActive: boolean;
}

export const userSchema = new Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      minLength: 3,
      maxLength: 20,
    },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, minLength: 8 },
    age: { type: Number, required: true, min: 18, max: 100 },
    role: {
      type: String,
      required: true,
      enum: ["admin", "user", "moderator"],
    },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
);

export default mongoose.model<IUser>("User", userSchema);
