const express = require("express");
const router = express.Router();

const Loan = require("../models/Loan");
const { fetchUser } = require("../middleware/auth");
const upload = require("../middleware/upload");

// APPLY FOR A LOAN
router.post(
  "/apply",
  fetchUser,
  upload.array("documents", 8),
  async (req, res) => {
    try {
      const {
        loanType,
        amount,
        duration,
        employmentType,
        monthlyIncome,
        purpose,
        documentTypes
      } = req.body;

      const allowedLoans = [
        "Home Loan",
        "Car Loan",
        "Personal Loan",
        "Business Loan",
        "Education Loan",
        "Gold Loan"
      ];

      if (!allowedLoans.includes(loanType)) {
        return res.status(400).json({
          message: "Invalid loan type"
        });
      }

      if (
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0 ||
        !Number.isFinite(Number(duration)) ||
        Number(duration) <= 0 ||
        !Number.isFinite(Number(monthlyIncome)) ||
        Number(monthlyIncome) <= 0 ||
        !employmentType ||
        !purpose
      ) {
        return res.status(400).json({
          message: "Please provide valid loan details"
        });
      }

      const types = JSON.parse(documentTypes || "[]");

      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          message: "Please upload required documents"
        });
      }

      if (
        !Array.isArray(types) ||
        types.length !== req.files.length ||
        types.some(type => typeof type !== "string" || !type.trim())
      ) {
        return res.status(400).json({
          message: "Invalid document information"
        });
      }

      const documents = req.files.map((file, index) => ({
        documentType: types[index],
        originalName: file.originalname,
        storedName: file.filename,
        mimeType: file.mimetype,
        size: file.size
      }));

      const loan = await Loan.create({
        user: req.user.id,
        loanType,
        amount: Number(amount),
        duration: Number(duration),
        employmentType,
        monthlyIncome: Number(monthlyIncome),
        purpose,
        documents,
        history: [{
          status: "Pending",
          remarks: "Application submitted",
          updatedBy: req.user.id
        }]
      });

      res.status(201).json({
        success: true,
        message: "Loan application submitted successfully",
        loan
      });

    } catch (error) {
      res.status(500).json({
        message: "Loan application failed"
      });
    }
  }
);

// CUSTOMER'S APPLICATIONS
router.get("/my-applications", fetchUser, async (req, res) => {
  try {
    const loans = await Loan.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json(loans);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch applications"
    });
  }
});

// CUSTOMER'S SINGLE APPLICATION AND HISTORY
router.get("/:id", fetchUser, async (req, res) => {
  try {
    const loan = await Loan.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!loan) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    res.json(loan);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch application"
    });
  }
});

module.exports = router;