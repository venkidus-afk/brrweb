import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  name: String,
  type: String,
  startDate: Date,
  duration: Number,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

export default mongoose.models.Project || mongoose.model("Project", ProjectSchema);
