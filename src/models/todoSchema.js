import mongoose from "mongoose";

const todoSchema = new mongoose.Schema(
  {
    challenge: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      default: new Date(),
    },
    status: {
      type: String,
      enum: ["pending", "active", "done"],
      default: "pending",
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Todo", todoSchema);
