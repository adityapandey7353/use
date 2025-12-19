const mongoose = require("mongoose");

module.exports = mongoose.model("Project", {
  image: String,
  name: String,
  description: String
});
