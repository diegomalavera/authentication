const permissionMiddeware = (required) => {
  return async (request, response, next) => {
    try {
      if (!request.user || !request.user.permissions) {
        throw new Error("El usuario no tiene permisos asigandos.");
      }

      if (!request.user.permissions.includes(required)) {
        throw new Error("el usuario no cuenta con los permisos.");
      }

      next();
    } catch (error) {
      return response.status(401).json({ message: error.message });
    }
  };
};

export default permissionMiddeware;
