const mongoose = require("mongoose");

const InquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  inquiry: String,
});

module.exports = mongoose.model("Inquiry", InquirySchema);
