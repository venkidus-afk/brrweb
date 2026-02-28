import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  await connectDB();

  const token = req.cookies.token;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const project = await Project.create({
    ...req.body,
    createdBy: decoded.id
  });

  res.status(201).json(project);
}
import { connectDB } from "@/lib/mongodb";
import Project from "@/models/Project";
import jwt from "jsonwebtoken";

export default async function handler(req, res) {
  await connectDB();

  const token = req.cookies.token;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  const project = await Project.create({
    ...req.body,
    createdBy: decoded.id
  });

  res.status(201).json(project);
}
