db = db.getSiblingDB("authentication");

db.createUser({
  user: "authentication-app",
  pwd: "211e5DGOs4T7qIueNjuq0",
  roles: [
    {
      role: "readWrite",
      db: "authentication",
    },
  ],
});

db.createCollection("roles");

const adminRoleId = ObjectId();

db.roles.insertOne({
  _id: adminRoleId,
  name: "Administrador",
  description: "Rol de administración del sistema",
  permissions: [
    "roles_read",
    "roles_create",
    "roles_update",
    "roles_delete",
    "users_read",
    "users_create",
    "users_update",
    "users_delete",
  ],
  enabled: true,
  createdAt: new Date(),
});

db.createCollection("users");

db.users.insertOne({
  name: "Diego",
  lastName: "Malavera",
  email: "dmalaver@uniminuto.edu.co",
  password: "$2b$10$1JoGlyp5fi2EQsTo.CqSM.DbhKk2H8Fieq9TjaDsNMv6F6t8q1Ora",
  enabled: true,
  roles: [adminRoleId],
  createdAt: new Date(),
});
