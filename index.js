import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import rolesRouter from "./app/controllers/roles.controller.js";
import usersRouter from "./app/controllers/users.controller.js";
import authRouter from "./app/controllers/auth.controller.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/roles", rolesRouter);
app.use("/users", usersRouter);
app.use("/auth", authRouter);

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Conectado a MongoDB");
  })
  .catch((err) => {
    console.error("Error al conectar a MongoDB:", err);
  });

app.listen(process.env.APP_PORT, () =>
  console.log(`Aplicación ejecutanto en el puerto ${process.env.APP_PORT}`),
);
