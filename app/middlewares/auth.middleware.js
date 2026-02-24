import jwt from "jsonwebtoken";

const authMiddeware = async (request, response, next) => {
  try {
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new Error("Acceso denegado");
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.APP_JWT_SECRET_KEY);

    request.user = {
      id: decoded.sub,
      name: decoded.name,
      permissions: decoded.permissions,
    };

    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return response.status(401).json({ message: "Token expirado" });
    }
    if (error.name === "JsonWebTokenError") {
      return response.status(401).json({ message: "Token inválido" });
    }
    if (error.name === "NotBeforeError") {
      return response.status(401).json({ message: "Token no activo" });
    }

    return response.status(401).json({ message: error.message });
  }
};

export default authMiddeware;
