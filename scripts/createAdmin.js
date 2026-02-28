import { connectDB } from "../lib/mongodb.js";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

async function run() {
  await connectDB();

  const hashed = await bcrypt.hash("Admin123!", 10);

  await User.create({
    name: "Super Admin",
    email: "admin@brr.com",
    password: hashed,
    role: "admin"
  });

  console.log("Admin created");
  process.exit();
}

run();
