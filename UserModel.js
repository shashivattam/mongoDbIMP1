const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
    min_len: 8,
  },
  conformPassword: {
    type: String,
    required: true,
    min_len: 6,
    validation: function () {
      this.conformPassword == this.password;
    },
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
});
module.exports = mongoose.model("UserModal", userSchema);
