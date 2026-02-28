import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export default async function handler(req, res) {
  await connectDB();
  const users = await User.find().select("-password");
  res.status(200).json(users);
}
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export default async function handler(req, res) {
  await connectDB();
  const users = await User.find().select("-password");
  res.status(200).json(users);
}
