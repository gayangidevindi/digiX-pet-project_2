import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // stays required for local signup
    googleId: { type: String, unique: true, sparse: true },
    facebookId: { type: String, unique: true, sparse: true },

    // ✅ Added fields
    profilePic: { type: String, default: "" }, // store Google/Facebook profile picture
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
