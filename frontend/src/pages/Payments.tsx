import { useEffect, useState } from "react";
import axios from "../api/axios";
import Navbar from "../components/Navbar";

function Payments() {
  const [amount, setAmount] = useState("");
  const [payments, setPayments] = useState<any[]>([]);

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get("/payments/history", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setPayments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addFunds = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "/payments/fund",
        {
          amount: Number(amount),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Funds Added Successfully");

      setAmount("");

      fetchPayments();
    } catch (error) {
      console.error(error);
      alert("Failed");
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
          background: "#f5f3ff",
          minHeight: "100vh",
        }}
      >
        <h1 style={{ color: "#6a0dad" }}>
          💳 Payments
        </h1>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            marginTop: "20px",
          }}
        >
          <h2>Add Funds</h2>

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "10px",
            }}
          />

          <button
            onClick={addFunds}
            style={{
              marginTop: "15px",
              background: "#6a0dad",
              color: "white",
              border: "none",
              padding: "12px 20px",
              borderRadius: "10px",
              cursor: "pointer",
            }}
          >
            Add Funds
          </button>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            marginTop: "25px",
          }}
        >
          <h2>Payment History</h2>

          {payments.length === 0 ? (
            <p>No payments found.</p>
          ) : (
            payments.map((payment) => (
              <div
                key={payment.id}
                style={{
                  borderBottom: "1px solid #eee",
                  padding: "15px 0",
                }}
              >
                <p>
                  Amount: ₹{payment.amount}
                </p>

                <p>
                  Status: {payment.status}
                </p>

                <p>
                  Type: {payment.type}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Payments;