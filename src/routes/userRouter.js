import express from "express";
import userController from "../controllers/userController.js";
import uploadMiddleware from "../middleware/uploadFile.js";
const userRouter = express.Router();

userRouter.get("/", userController.getAll);
userRouter.get("/:id", userController.getUser);
userRouter.post("/", uploadMiddleware, userController.createUser);
userRouter.patch("/:id", uploadMiddleware, userController.updateUser);
userRouter.delete("/:id", (req, res) => res.json({ message: "delete user" }));

export default userRouter;
