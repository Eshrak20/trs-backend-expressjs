/* eslint-disable @typescript-eslint/no-explicit-any */
import bcryptjs from "bcryptjs";
import httpStatus from "http-status-codes";
import { IAuthProvider, IUser } from "./user.interface";
import AppError from "../../errorHelpers/AppError";
import { UserModel } from "./user.model";
import { envVars } from "../../config/env";

const createUser = async (payload: Partial<IUser>) => {
  const { email, password,secret, ...rest } = payload;

  if (secret !== envVars.WEB_SECRET) {
    throw new AppError(httpStatus.BAD_REQUEST, "Wrong Secret key");
    
  }
  if (!email || !password) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Email and password are required."
    );
  }

  const isUserExist = await UserModel.findOne({ email });
  if (isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User already exists.");
  }
  const hashedPassword = await bcryptjs.hash(
    password,
    Number(envVars.BCRYPT_SALT_ROUND) || 10
  );

  const authProvider: IAuthProvider = {
    provider: "credentials",
    providerId: email,
  };

  const user = await UserModel.create({
    email,
    password: hashedPassword,
    auths: [authProvider],
    secret,
    ...rest,
  });

  return user;
};
const updateUser = async (
  userId: string,
  payload: Partial<IUser>,
) => {
  const ifUserExist = await UserModel.findById(userId);

  if (!ifUserExist) {
    throw new AppError(httpStatus.NOT_FOUND, "User Not Found");
  }

  if (payload.password) {
    const salt = await bcryptjs.genSalt(Number(envVars.BCRYPT_SALT_ROUND));
    payload.password = await bcryptjs.hash(payload.password, salt);
  }

  const newUpdatedUser = await UserModel.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  });

  return newUpdatedUser;
};


const myProfile = async (id: string) => {
  const user = await UserModel.findById(id).select("-password");

  if (!user) {
    throw new Error("User not found");
  }
  return { data: user };
};


export const UserServices = {
  createUser,
  updateUser,
  myProfile,
};
