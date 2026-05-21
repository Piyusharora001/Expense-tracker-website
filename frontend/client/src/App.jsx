import { useEffect, useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  // Load data from localStorage
  const [expenses, setExpenses] = useState(() => {
    const savedExpenses = localStorage.getItem("expenses");
    return savedExpenses ? JSON.parse(savedExpenses) : [];
  });

  // Save data to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // Add Expense
  const addExpense = () => {
    if (!title || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      title,
      amount,
    };

    setExpenses([...expenses, newExpense]);

    setTitle("");
    setAmount("");
  };

  // Delete Expense
  const deleteExpense = (indexToDelete) => {
    const updatedExpenses = expenses.filter(
      (_, index) => index !== indexToDelete
    );

    setExpenses(updatedExpenses);
  };

  // Calculate Total
  const total = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #6dd5ed 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "450px",
          background: "white",
          padding: "25px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#1e3c72",
          }}
        >
          💰 Expense Tracker
        </h1>

        {/* Total Card */}
        <div
          style={{
            background: "linear-gradient(135deg, #43cea2, #185a9d)",
            color: "white",
            padding: "20px",
            borderRadius: "15px",
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          <h2 style={{ margin: "0" }}>Total Expense</h2>

          <h1 style={{ marginTop: "10px" }}>₹ {total}</h1>
        </div>

        {/* Input Fields */}
        <input
          type="text"
          placeholder="Enter Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "12px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            outline: "none",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />

        {/* Add Button */}
        <button
          onClick={addExpense}
          style={{
            width: "100%",
            padding: "12px",
            border: "none",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #ff9966, #ff5e62)",
            color: "white",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "0.3s",
          }}
        >
          ➕ Add Expense
        </button>

        {/* Expense List */}
        <div style={{ marginTop: "25px" }}>
          {expenses.length === 0 ? (
            <p
              style={{
                textAlign: "center",
                color: "gray",
              }}
            >
              No Expenses Added Yet
            </p>
          ) : (
            expenses.map((expense, index) => (
              <div
                key={index}
                style={{
                  background: "#f8f9fa",
                  padding: "15px",
                  borderRadius: "12px",
                  marginBottom: "12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                }}
              >
                <div>
                  <h3
                    style={{
                      margin: "0",
                      color: "#333",
                    }}
                  >
                    {expense.title}
                  </h3>

                  <p
                    style={{
                      margin: "5px 0 0",
                      color: "#555",
                      fontWeight: "bold",
                    }}
                  >
                    ₹ {expense.amount}
                  </p>
                </div>

                <button
                  onClick={() => deleteExpense(index)}
                  style={{
                    padding: "8px 14px",
                    border: "none",
                    borderRadius: "8px",
                    background: "#ff4d4d",
                    color: "white",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;