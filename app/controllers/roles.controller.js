import { Router } from "express";
import * as roleService from "../services/roles.service.js";
import authMiddeware from "../middlewares/auth.middleware.js";
import permissionMiddeware from "../middlewares/permission.middleware.js";

const rolesList = async (request, response) => {
  const roles = await roleService.findRoles();
  response.json(roles);
};

const rolesFind = async (request, response) => {
  try {
    const { id } = request.params;
    const role = await roleService.findRoleById(id);
    response.json(role);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const roleCreate = async (request, response) => {
  try {
    const role = await roleService.createRole(request.body);
    response.status(201).json(role);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const roleUpdate = async (request, response) => {
  try {
    const { id } = request.params;
    const role = await roleService.updateRole(id, request.body);
    response.status(201).json(role);
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const roleDelete = async (request, response) => {
  try {
    const { id } = request.params;
    await roleService.deleteRole(id);
    response.status(201).json({ message: "Rol eliminado correctamente." });
  } catch (error) {
    response.status(400).json({ message: error.message });
  }
};

const rolesRouter = Router();
rolesRouter.get(
  "/",
  authMiddeware,
  permissionMiddeware("roles_read"),
  rolesList,
);
rolesRouter.get(
  "/:id",
  authMiddeware,
  permissionMiddeware("roles_read"),
  rolesFind,
);
rolesRouter.post(
  "/",
  authMiddeware,
  permissionMiddeware("roles_create"),
  roleCreate,
);
rolesRouter.put(
  "/:id",
  authMiddeware,
  permissionMiddeware("roles_update"),
  roleUpdate,
);
rolesRouter.delete(
  "/:id",
  authMiddeware,
  permissionMiddeware("roles_delete"),
  roleDelete,
);

export default rolesRouter;
