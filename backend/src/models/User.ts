import mongoose from "mongoose";
import bcrypt from "bcrypt";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: [
      "Admin",
      "Borrower",
      "Sales",
      "Sanction",
      "Disbursement",
      "Collection"
    ],
    default: "Borrower"
  }
});

// Central fix: never serialise the bcrypt password hash. Any response that
// returns a user document (signup / login / me) goes through toJSON, so the
// hash is stripped even if a controller forgets to strip it explicitly.
const stripPassword = (_doc: any, ret: any) => {
  delete ret.password;
  return ret;
};

UserSchema.set("toJSON", { transform: stripPassword });
UserSchema.set("toObject", { transform: stripPassword });

UserSchema.pre("save", async function (next) {
  const user: any = this;

  if (!user.isModified("password")) return next();

  user.password = await bcrypt.hash(String(user.password), 10);

  next();
});

export default mongoose.model("User", UserSchema);
