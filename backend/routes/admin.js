const express = require("express");
//this part provides statistics,loan history, application management and ststus updates.
const router = express.Router();

const User = require("../models/User");
const Loan = require("../models/Loan");

const { fetchUser, isAdmin } = require("../middleware/auth");

// ALL ADMIN ROUTES REQUIRE ADMIN LOGIN
router.use(fetchUser, isAdmin);

// ADMIN DASHBOARD STATISTICS
router.get("/dashboard", async (req, res) => {
  try {
    const [
      totalCustomers,
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications,
      underReviewApplications
    ] = await Promise.all([
      User.countDocuments({ role: "customer" }),
      Loan.countDocuments(),
      Loan.countDocuments({ status: "Pending" }),
      Loan.countDocuments({ status: "Approved" }),
      Loan.countDocuments({ status: "Rejected" }),
      Loan.countDocuments({ status: "Under Review" })
    ]);

    const totalLoanAmount = await Loan.aggregate([
      {
        $match: { status: "Approved" }
      },
      {
        $group: {
          _id: null,
          total: { $sum: "$amount" }
        }
      }
    ]);

    const recentApplications = await Loan.find()
      .populate("user", "name email phone")
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      totalCustomers,
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications,
      underReviewApplications,
      totalApprovedLoanAmount:
        totalLoanAmount[0]?.total || 0,
      recentApplications
    });

  } catch (error) {
    res.status(500).json({
      message: "Dashboard loading failed"
    });
  }
});

// ALL CUSTOMERS
router.get("/customers", async (req, res) => {
  try {
    const customers = await User.find({
      role: "customer"
    }).select("-password").sort({ createdAt: -1 });

    res.json(customers);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch customers"
    });
  }
});

// ALL LOAN APPLICATIONS
router.get("/applications", async (req, res) => {
  try {
    const filter = {};

    if (req.query.status) {
      filter.status = req.query.status;
    }

    if (req.query.loanType) {
      filter.loanType = req.query.loanType;
    }

    const applications = await Loan.find(filter)
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    res.json(applications);

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch loan applications"
    });
  }
});

// PARTICULAR CUSTOMER'S LOAN HISTORY
router.get("/customers/:id/history", async (req, res) => {
  try {
    const customer = await User.findOne({
      _id: req.params.id,
      role: "customer"
    }).select("-password");

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found"
      });
    }

    const loans = await Loan.find({
      user: customer._id
    }).sort({ createdAt: -1 });

    res.json({
      customer,
      loans
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch customer history"
    });
  }
});

// UPDATE APPLICATION STATUS
router.put("/applications/:id/status", async (req, res) => {
  try {
    const { status, remarks } = req.body;

    const allowedStatuses = [
      "Pending",
      "Under Review",
      "Approved",
      "Rejected"
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid status"
      });
    }

    const loan = await Loan.findById(req.params.id);

    if (!loan) {
      return res.status(404).json({
        message: "Application not found"
      });
    }

    loan.status = status;

    loan.history.push({
      status,
      remarks: remarks || "Status updated by admin",
      updatedBy: req.user.id
    });

    await loan.save();

    res.json({
      success: true,
      message: "Application status updated",
      loan
    });

  } catch (error) {
    res.status(500).json({
      message: "Unable to update status"
    });
  }
});

// SECURE DOCUMENT DOWNLOAD / VIEW
router.get(
  "/applications/:id/documents/:index",
  async (req, res) => {
    try {
      const loan = await Loan.findById(req.params.id);

      if (!loan) {
        return res.status(404).json({
          message: "Application not found"
        });
      }

      const index = Number(req.params.index);

      if (
        !Number.isInteger(index) ||
        index < 0 ||
        index >= loan.documents.length
      ) {
        return res.status(404).json({
          message: "Document not found"
        });
      }

      const document = loan.documents[index];
      const path = require("path");
      const fs = require("fs");

      const filePath = path.join(
        __dirname,
        "../uploads",
        document.storedName
      );

      if (!fs.existsSync(filePath)) {
        return res.status(404).json({
          message: "Document file not found"
        });
      }

      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader("Content-Type", "application/octet-stream");

      res.download(filePath, document.originalName);

    } catch (error) {
      res.status(500).json({
        message: "Unable to access document"
      });
    }
  }
);

module.exports = router;