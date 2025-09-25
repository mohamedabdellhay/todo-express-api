import bcrypt from "bcrypt";

class Password {
  static async hashPassword(plainTextPassword) {
    const saltRounds = 10; // Or a higher value for increased security
    const hashedPassword = await bcrypt.hash(plainTextPassword, saltRounds);
    return hashedPassword;
  }
  static async verifyPassword(plainTextPassword, hashedPassword) {
    const match = await bcrypt.compare(plainTextPassword, hashedPassword);
    return match; // Returns true if passwords match, false otherwise
  }
}

// export Password class
export default Password;
