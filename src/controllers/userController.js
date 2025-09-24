import userSchema from "../models/userSchema.js";
import Password from "../utils/bcrypt.js";
class userController {
  // Get all users
  async getAll(req, res) {
    try {
      const users = await userSchema.find(
        {},
        { userName: 1, email: 1, avatar: 1, role: 1, createdAt: 1 }
      );
      res.status(200).json({
        status: "success",
        results: users.length,
        data: users,
      });
    } catch (error) {
      res.status(500).json({
        status: "error",
        message: error.message,
      });
    }
  }

  async getUser(req, res) {
    const id = req.params.id;
    try {
      const user = await userSchema.findById(id, {
        email: 1,
        password: 1,
        role: 1,
        avatar: 1,
      });
      res.status(200).json({
        status: "success",
        user,
      });
    } catch (error) {
      res.status(500).json({
        status: "error",
        message: error.message,
      });
    }
  }

  async createUser(req, res) {
    try {
      /**
       * userName: required,
       * email: required,
       * password: required,
       * avatar: not-required,
       * role: default 'user'
       */
      const body = req.body;

      const newUser = await userSchema.create({
        ...body,
        password: await Password.hashPassword(req.body.password),
      });
      res.status(201).json({
        status: "success",
        message: "User created successfully",
        data: newUser,
      });
    } catch (error) {
      res.status(400).json({
        status: "error",
        message: error.message,
      });
    }
  }

  async updateUser(req, res) {
    const id = req.params.id;
    try {
      const user = await userSchema.findOneAndUpdate({ _id: id }, req.body, {
        new: true,
      });
      res.json({
        status: "success",
        user,
      });
    } catch (error) {
      res.status(400).json({
        status: "error",
        message: error.message,
      });
    }
  }
}

export default new userController();
