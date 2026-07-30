// src/pages/LoanApplication.jsx
import { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";

const LOAN_PURPOSES = [
  "Business Expansion",
  "Inventory Purchase",
  "Equipment Financing",
  "Working Capital",
  "Debt Consolidation",
  "Other",
];

export default function LoanApplication() {
  const { currentUser } = useAuth();
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState(LOAN_PURPOSES[0]);
  const [term, setTerm] = useState("");
  const [termUnit, setTermUnit] = useState("months");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const numericAmount = Number(amount);
    if (!amount || isNaN(numericAmount) || numericAmount <= 0) {
      return "Please enter a valid loan amount greater than 0.";
    }
    const numericTerm = Number(term);
    if (!term || isNaN(numericTerm) || numericTerm <= 0) {
      return "Please enter a valid loan term.";
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setSubmitting(true);
    try {
      await addDoc(collection(db, "loanApplications"), {
        userId: currentUser.uid,
        userEmail: currentUser.email,
        amount: Number(amount),
        purpose,
        term: Number(term),
        termUnit,
        status: "pending",
        createdAt: serverTimestamp(),
      });
      setSuccess("Your loan application has been submitted successfully.");
      setAmount("");
      setTerm("");
      setPurpose(LOAN_PURPOSES[0]);
      setTermUnit("months");
    } catch (err) {
      setError("Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-container">
        <p className="page-eyebrow">New Application</p>
        <div className="card">
          <h1>Apply for a Loan</h1>
          <p className="page-subtitle">
            Fill out the details below to submit a new loan application.
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit}>
            <label htmlFor="amount">Loan Amount (₦)</label>
            <input
              id="amount"
              type="number"
              min="1"
              className="money"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 500000"
            />

            <label htmlFor="purpose">Loan Purpose</label>
            <select
              id="purpose"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            >
              {LOAN_PURPOSES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <label htmlFor="term">Loan Term</label>
            <div className="term-row">
              <input
                id="term"
                type="number"
                min="1"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="e.g. 12"
              />
              <select
                value={termUnit}
                onChange={(e) => setTermUnit(e.target.value)}
              >
                <option value="months">Months</option>
                <option value="years">Years</option>
              </select>
            </div>

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}