import mongoose from "mongoose";
import Role from "../models/role.model.js";

export const findRoles = async () => {
  return await Role.find();
};

export const findRoleById = async (id) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new Error("El ID del rol es invalido.");
  }

  const role = await Role.findById(id);

  if (!role) {
    throw new Error("El rol no existe.");
  }

  return role;
};

export const createRole = async (data) => {
  const role = new Role(data);
  return await role.save();
};

export const updateRole = async (id, data) => {
  const role = await findRoleById(id);
  Object.assign(role, data);
  return await role.save();
};

export const deleteRole = async (id) => {
  const role = await findRoleById(id);
  return await role.deleteOne();
};
