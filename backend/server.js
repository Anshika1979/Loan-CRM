const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectToMongo = require("./config/db");

dotenv.config();

const app = express();

app.use(cors({
  origin: process.env.FRONTEND_URL
}));

app.use(express.json());

connectToMongo();

app.get("/", (req, res) => {
  res.send("Banking Loan CRM API is running");
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/loans", require("./routes/loan"));
app.use("/api/admin", require("./routes/admin"));

// Upload errors
app.use((err, req, res, next) => {
  if (err instanceof require("multer").MulterError) {
    return res.status(400).json({
      message: err.message
    });
  }

  if (err) {
    return res.status(400).json({
      message: err.message
    });
  }

  next();
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});