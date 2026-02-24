import { Router } from "express";
import * as userService from "../services/users.service.js";
import authMiddeware from "../middlewares/auth.middleware.js";
import permissionMiddeware from "../middlewares/permission.middleware.js";

const usersList = async (request, response) => {
  const users = await userService.findUsers();
  response.json(users);
};

const usersFind = async (request, response) => {
  try {
    const { id } = request.params;
    const user = await userService.findUserById(id);
    response.json(user);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const userCreate = async (request, response) => {
  try {
    const user = await userService.createUser(request.body);
    response.status(201).json(user);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const userUpdate = async (request, response) => {
  try {
    const { id } = request.params;
    const user = await userService.updateUser(id, request.body);
    response.status(201).json(user);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const userDelete = async (request, response) => {
  try {
    const { id } = request.params;
    await userService.deleteUser(id);
    response.status(201).json({ message: "Usuario eliminado correctamente." });
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const usersRouter = Router();
usersRouter.get(
  "/",
  authMiddeware,
  permissionMiddeware("users_read"),
  usersList,
);
usersRouter.get(
  "/:id",
  authMiddeware,
  permissionMiddeware("users_read"),
  usersFind,
);
usersRouter.post(
  "/",
  authMiddeware,
  permissionMiddeware("users_create"),
  userCreate,
);
usersRouter.put(
  "/:id",
  authMiddeware,
  permissionMiddeware("users_update"),
  userUpdate,
);
usersRouter.delete(
  "/:id",
  authMiddeware,
  permissionMiddeware("users_delete"),
  userDelete,
);

export default usersRouter;
