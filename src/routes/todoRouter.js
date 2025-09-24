import express from "express";
import todoController from "../controllers/todoController.js";
const todoRouter = express.Router();

todoRouter.get("/", todoController.getAll);
todoRouter.get("/:id", todoController.getTopic);
todoRouter.post("/", todoController.createTopic);
todoRouter.patch("/:id", todoController.updateTopic);
todoRouter.delete("/:id", todoController.deleteTopic);

export default todoRouter;
