 const mongoose = require("mongoose");
 
//This is the main model of the project. It stores loan applications, requested amounts, documents and application status.

const LoanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  loanType: {
    type: String,
    enum: [
      "Home Loan",
      "Car Loan",
      "Personal Loan",
      "Business Loan",
      "Education Loan",
      "Gold Loan"
    ],
    required: true
  },

  amount: {
    type: Number,
    required: true,
    min: 1
  },

  duration: {
    type: Number,
    required: true
  },

  employmentType: {
    type: String,
    required: true
  },

  monthlyIncome: {
    type: Number,
    required: true
  },

  purpose: {
    type: String,
    required: true
  },

  documents: [{
    documentType: String,
    originalName: String,
    storedName: String,
    mimeType: String,
    size: Number,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],

  status: {
    type: String,
    enum: [
      "Pending",
      "Under Review",
      "Approved",
      "Rejected"
    ],
    default: "Pending"
  },

  history: [{
    status: String,
    remarks: String,
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    date: {
      type: Date,
      default: Date.now
    }
  }],

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Loan", LoanSchema);