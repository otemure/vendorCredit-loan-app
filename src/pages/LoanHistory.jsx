// src/pages/LoanHistory.jsx
import { useEffect, useState } from "react";
import { collection, query, where, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";

export default function LoanHistory() {
  const { currentUser } = useAuth();
  const [loans, setLoans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchLoans() {
      setLoading(true);
      setError("");
      try {
        const q = query(
          collection(db, "loanApplications"),
          where("userId", "==", currentUser.uid),
          orderBy("createdAt", "desc")
        );
        const snapshot = await getDocs(q);
        const results = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setLoans(results);
      } catch (err) {
        console.error("Loan history fetch failed:", err);
        setError(
          "Could not load loan history. If this is your first time, Firestore may need a moment to index the query."
        );
      } finally {
        setLoading(false);
      }
    }

    if (currentUser) fetchLoans();
  }, [currentUser]);

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="page-container">
        <p className="page-eyebrow">Account Record</p>
        <div className="card">
          <h1>Loan History</h1>
          <p className="page-subtitle">All loan applications tied to your account.</p>

          {loading && (
            <div className="loading-state">
              <div className="spinner"></div>
              <span>Loading your loans...</span>
            </div>
          )}
          {error && <div className="alert alert-error">{error}</div>}

          {!loading && !error && loans.length === 0 && (
            <div className="empty-state">
              <span className="empty-state-icon">—</span>
              You haven't applied for any loans yet. Once you do, they'll appear here.
            </div>
          )}

          {!loading && loans.length > 0 && (
            <table className="loan-table">
              <thead>
                <tr>
                  <th>Amount</th>
                  <th>Purpose</th>
                  <th>Term</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan) => (
                  <tr key={loan.id}>
                    <td className="money">
                      ₦{Number(loan.amount).toLocaleString()}
                    </td>
                    <td>{loan.purpose}</td>
                    <td className="money">
                      {loan.term} {loan.termUnit}
                    </td>
                    <td>
                      <span className={`status-badge status-${loan.status}`}>
                        {loan.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </div>
  );
}