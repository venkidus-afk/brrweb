import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  await connectDB();

  const token = req.cookies.token;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  let projects;

  if (decoded.role === "admin") {
    projects = await Project.find();
  } else {
    projects = await Project.find({ createdBy: decoded.id });
  }

  res.status(200).json(projects);
}
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  await connectDB();

  const token = req.cookies.token;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  let projects;

  if (decoded.role === "admin") {
    projects = await Project.find();
  } else {
    projects = await Project.find({ createdBy: decoded.id });
  }

  res.status(200).json(projects);
}
