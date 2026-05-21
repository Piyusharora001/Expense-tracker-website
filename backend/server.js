const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary Expenses Array
let expenses = [];

// Home Route
app.get("/", (req, res) => {
  res.send("Expense Tracker Backend Running");
});

// Get All Expenses
app.get("/expenses", (req, res) => {
  res.json(expenses);
});

// Add Expense
app.post("/expenses", (req, res) => {
  const newExpense = req.body;

  expenses.push(newExpense);

  res.json({
    message: "Expense Added",
    expense: newExpense,
  });
});

app.listen(5000, () => {
  console.log("Server Started on Port 5000");
});