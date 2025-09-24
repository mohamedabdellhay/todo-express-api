import jwt from "jsonwebtoken";
import userSchema from "../models/userSchema.js";
import Password from "../utils/bcrypt.js";

class AuthService {
  static async login(req, res) {
    const JWT_SECRET = process.env.JWT_SECRET;
    const JWT_EXPIRES = process.env.JWT_EXPIRES || "1d";

    if (!JWT_SECRET) {
      throw new Error(
        "Missing JWT_SECRET environment variable. Set JWT_SECRET in .env or environment."
      );
    }
    console.log(req.body);
    const { email, password } = req.body;
    const user = await userSchema.findOne({ email });
    if (!user)
      return res
        .status(401)
        .json({ status: 401, message: "Invalid credentials" });

    const isMatch = await Password.verifyPassword(password, user.password);
    if (!isMatch)
      return res
        .status(401)
        .json({ status: 401, message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      JWT_SECRET,
      {
        expiresIn: JWT_EXPIRES,
      }
    );

    res.json({ user, token });
  }

  static async register(req, res) {
    try {
      /**
       * userName: required,
       * email: required,
       * password: required,
       * avatar: not-required,
       * role: default 'user'
       */
      const body = req.body;
      console.log(body);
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
}

export default AuthService;
