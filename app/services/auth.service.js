import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import * as userService from "./users.service.js";

export const login = async (data) => {
  const user = await userService.findUserByEmail(data.email);

  const permissions = user.roles.flatMap((role) => role.permissions);

  const isValid = await bcrypt.compare(data.password, user.password);

  if (!isValid) {
    throw new Error("La contraseña es incorrecta.");
  }
  
  const payload = {
    sub: user.id,
    name: `${user.name} ${user.lastName}`,
    permissions: permissions,
  };

  const token = jwt.sign(payload, process.env.APP_JWT_SECRET_KEY, {
    expiresIn: "1h",
  });

  return {
    accessToken: token,
  };
};
