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

UserSchema.pre("save", async function (next) {
  const user: any = this;

  if (!user.isModified("password")) return next();

  user.password = await bcrypt.hash(String(user.password), 10);

  next();
});

export default mongoose.model("User", UserSchema);
