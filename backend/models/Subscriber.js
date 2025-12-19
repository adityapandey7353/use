const mongoose = require("mongoose");

module.exports = mongoose.model("Subscriber", {
  email: String
});
