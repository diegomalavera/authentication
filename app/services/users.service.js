import mongoose from "mongoose";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const findUsers = async () => {
  return await User.find();
};

export const findUserById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("El ID del usuario es invalido.");
  }

  const user = await User.findById(id);

  if (!user) {
    throw new Error("El usuario no existe.");
  }

  return user;
};

export const findUserByEmail = async (email) => {
  const user = await User.findOne({ email: email })
    .select("+password")
    .populate("roles", "name permissions");

  if (!user) {
    throw new Error("El usuario no existe.");
  }

  return user;
};

export const createUser = async (data) => {
  const user = new User(data);
  user.password = await bcrypt.hash(user.password, 10);
  return await user.save();
};

export const updateUser = async (id, data) => {
  const user = await findUserById(id);
  Object.assign(user, data);
  return await user.save();
};

export const deleteUser = async (id) => {
  const user = await findUserById(id);
  return await user.deleteOne();
};
