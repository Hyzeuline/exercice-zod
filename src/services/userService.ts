import User, { IUser } from "../models/User";
import {
  CreateUserBody,
  UpdateUserBody,
  UsersQuery,
} from "../validations/userSchemas";

interface PaginatedResult {
  data: IUser[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const getAllUsers = async (
  query: UsersQuery,
): Promise<PaginatedResult> => {
  const { page, limit, role, isActive } = query;

  // Construction du filtre
  const filter: Record<string, unknown> = {};
  if (role) filter.role = role;
  if (isActive !== undefined) filter.isActive = isActive;

  // Requêtes en parallèle : données + count total
  const [users, total] = await Promise.all([
    User.find(filter)
      .select("-password")
      .skip((page - 1) * limit)
      .limit(limit),
    User.countDocuments(filter),
  ]);

  return {
    data: users,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getUserById = async (id: string): Promise<IUser | null> => {
  return await User.findById(id).select("-password");
};

export const createUser = async (
  data: CreateUserBody,
): Promise<Partial<IUser>> => {
  const user = new User(data);
  await user.save();
  return user;
};

export const updateUser = async (
  id: string,
  data: UpdateUserBody,
): Promise<Partial<IUser | null>> => {
  return await User.findByIdAndUpdate(id, data).select("-password");
};

export const deleteUser = async (id: string): Promise<IUser | null> => {
  return await User.findByIdAndDelete(id);
};
