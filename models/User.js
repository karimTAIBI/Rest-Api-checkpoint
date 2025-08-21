const mongoose = require("mongoose");

// schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: Number
});

// model
const User = mongoose.model("User", userSchema);

module.exports = User;
