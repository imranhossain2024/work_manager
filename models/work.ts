import { Schema, model, models } from "mongoose";

const WorkSchema = new Schema({
  title:       { type: String, required: true },
  description: { type: String },
  status:      { type: String, enum: ["pending", "in-progress", "done"], default: "pending" },
  priority:    { type: String, enum: ["low", "medium", "high"], default: "medium" },
  deadline:    { type: Date },
  createdBy:   { type: Schema.Types.ObjectId, ref: "User" },
  createdAt:   { type: Date, default: Date.now },
});

const Work = models.Work || model("Work", WorkSchema);
export default Work;