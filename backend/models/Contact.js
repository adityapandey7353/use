const mongoose = require("mongoose");

module.exports = mongoose.model("Contact", {
  fullName: String,
  email: String,
  mobile: String,
  city: String
});
