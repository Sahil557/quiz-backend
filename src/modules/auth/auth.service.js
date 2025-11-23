import prisma from "../../database/prisma.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import ApiError from "../../errors/ApiError.js";

class AuthService {
  async register(data, adminUser) {
    if (!adminUser || adminUser.role !== "ADMIN") {
      throw ApiError.Forbidden("Only Admin can create users");
    }
    const { name, email, password } = data;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw ApiError.Conflict("Email already exists");
    }

    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS, 10) || 10;
    const hash = await bcrypt.hash(password, saltRounds);

    const user = await prisma.user.create({
      data: { name, email, password: hash, role: "PUBLIC" }
    });

    return { message: "User registered", user };
  }

  async login(data) {
    const { email, password } = data;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw ApiError.Unauthorized("User not found");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw ApiError.Unauthorized("Invalid credentials");

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.EXPIRE_IN }
    );

    return { message: "Login successful", token, user };
  }
}

export default new AuthService();
