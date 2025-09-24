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

// // Example usage:
// hashPassword("mySecretPassword123")
//   .then((hash) => console.log("Hashed password:", hash))
//   .catch((err) => console.error("Error hashing password:", err));

// // Example usage:
// const storedHash = "$2b$10$abcdefghijklmnopqrstuvwxyza.1234567890abcdefghijkl"; // Replace with a real stored hash
// verifyPassword("mySecretPassword123", storedHash)
//   .then((match) => {
//     if (match) {
//       console.log("Password verified successfully!");
//     } else {
//       console.log("Incorrect password.");
//     }
//   })
//   .catch((err) => console.error("Error verifying password:", err));

export default Password;
