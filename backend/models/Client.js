const mongoose = require("mongoose");

module.exports = mongoose.model("Client", {
  image: String,
  name: String,
  description: String,
  designation: String
});
