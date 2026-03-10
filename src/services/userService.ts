import User, { IUser } from "../models/User";

export const getAllUsers = async (
  limit: number,
  skip: number,
  filters: any,
): Promise<IUser[]> => {
  return await User.find(filters).limit(limit).skip(skip);
};
export const getUserById = async (id: string): Promise<IUser | null> => {
  return await User.findById(id).select("-password");
};

export const createUser = async (data: IUser): Promise<Partial<IUser>> => {
  const user = new User(data);
  await user.save();
  const userObj = user.toObject();
  //   delete userObj.password;
  return userObj;
};

export const updateUser = async (
  id: string,
  data: IUser,
): Promise<Partial<IUser | null>> => {
  return await User.findByIdAndUpdate(id, data).select("-password");
};

export const deleteUser = async (id: string): Promise<IUser | null> => {
  return await User.findByIdAndDelete(id);
};
