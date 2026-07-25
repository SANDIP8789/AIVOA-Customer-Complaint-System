import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  setComplaints,
} from "./redux/complaintSlice";
import axios from "axios";
import "./App.css";

function App() {
  const dispatch = useDispatch();

  const complaints = useSelector(
    (state) => state.complaints.complaints
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [aiResult, setAiResult] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const [formData, setFormData] = useState({
    customer_name: "",
    product_name: "",
    batch_number: "",
    complaint_description: "",
    status: "Open",
  });

  useEffect(() => {
    fetchComplaints();
  }, []);

  // Dashboard Statistics
  const totalComplaints = complaints.length;

  const openComplaints = complaints.filter(
    (c) => c.status === "Open"
  ).length;

  const progressComplaints = complaints.filter(
    (c) => c.status === "In Progress"
  ).length;

  const closedComplaints = complaints.filter(
    (c) => c.status === "Closed"
  ).length;

  // Fetch Complaints
  const fetchComplaints = async () => {
    try {
      const response = await axios.get(
        "http://127.0.0.1:8000/complaints"
      );

      dispatch(setComplaints(response.data));
    } catch (error) {
      console.error(error);
    }
  };

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit Complaint
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditing) {
        await axios.put(
          `http://127.0.0.1:8000/complaints/${editId}`,
          formData
        );

        alert("Complaint Updated Successfully!");
      } else {
        await axios.post(
          "http://127.0.0.1:8000/complaints",
          formData
        );

        alert("Complaint Submitted Successfully!");
      }

      setFormData({
        customer_name: "",
        product_name: "",
        batch_number: "",
        complaint_description: "",
        status: "Open",
      });

      setIsEditing(false);
      setEditId(null);

      fetchComplaints();
    } catch (error) {
      console.error(error);
    }
  };
    // Delete Complaint
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this complaint?")) return;

    try {
      await axios.delete(
        `http://127.0.0.1:8000/complaints/${id}`
      );

      alert("Complaint Deleted Successfully!");

      fetchComplaints();
    } catch (error) {
      console.error(error);
    }
  };

  // Edit Complaint
  const handleEdit = (complaint) => {
    setFormData({
      customer_name: complaint.customer_name,
      product_name: complaint.product_name,
      batch_number: complaint.batch_number,
      complaint_description: complaint.complaint_description,
      status: complaint.status,
    });

    setEditId(complaint.id);
    setIsEditing(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // AI Analyze
  const handleAnalyze = async (description) => {
    try {
      setLoadingAI(true);

      const response = await axios.post(
        "http://127.0.0.1:8000/ai/analyze",
        {
          complaint: description,
        }
      );

      setAiResult(response.data);
    } catch (error) {
      console.error(error);
      alert("AI Analysis Failed");
    } finally {
      setLoadingAI(false);
    }
  };

  // Search Filter
  const filteredComplaints = complaints.filter(
    (item) =>
      item.customer_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      item.product_name
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">

      <h1>🧠 AIVOA AI Complaint Management System</h1>

      {/* Dashboard Cards */}

      <div className="dashboard">

        <div className="card">
          <h2>{totalComplaints}</h2>
          <p>Total Complaints</p>
        </div>

        <div className="card">
          <h2>{openComplaints}</h2>
          <p>Open</p>
        </div>

        <div className="card">
          <h2>{progressComplaints}</h2>
          <p>In Progress</p>
        </div>

        <div className="card">
          <h2>{closedComplaints}</h2>
          <p>Closed</p>
        </div>

      </div>

      {/* Complaint Form */}

      <form onSubmit={handleSubmit} className="form">

        <input
          type="text"
          name="customer_name"
          placeholder="Customer Name"
          value={formData.customer_name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="product_name"
          placeholder="Product Name"
          value={formData.product_name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="batch_number"
          placeholder="Batch Number"
          value={formData.batch_number}
          onChange={handleChange}
          required
        />

        <textarea
          name="complaint_description"
          placeholder="Complaint Description"
          value={formData.complaint_description}
          onChange={handleChange}
          required
        />

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Open</option>
          <option>In Progress</option>
          <option>Closed</option>
        </select>

        <button type="submit">
          {isEditing ? "Update Complaint" : "Submit Complaint"}
        </button>

      </form>
            <input
        className="search"
        type="text"
        placeholder="🔍 Search Customer or Product"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Batch</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {filteredComplaints.length > 0 ? (

            filteredComplaints.map((item) => (

              <tr key={item.id}>

                <td>{item.id}</td>

                <td>{item.customer_name}</td>

                <td>{item.product_name}</td>

                <td>{item.batch_number}</td>

                <td>

                  <span
                    className={
                      item.status === "Open"
                        ? "status-open"
                        : item.status === "In Progress"
                        ? "status-progress"
                        : "status-closed"
                    }
                  >
                    {item.status}
                  </span>

                </td>

                <td>

                  <button
                    onClick={() => handleEdit(item)}
                    style={{ marginRight: "8px" }}
                  >
                    ✏ Edit
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    style={{
                      marginRight: "8px",
                      background: "#dc3545",
                    }}
                  >
                    🗑 Delete
                  </button>

                  <button
                    onClick={() =>
                      handleAnalyze(
                        item.complaint_description
                      )
                    }
                    style={{
                      background: "#198754",
                    }}
                  >
                    🤖 Analyze AI
                  </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="6">
                No complaints found.
              </td>

            </tr>

          )}

        </tbody>

      </table>

      {loadingAI && (

        <div className="loading">
          🤖 AI is analyzing the complaint...
        </div>

      )}
            {aiResult && (
        <div className="ai-card">

          <h2>🤖 AI Complaint Analysis</h2>

          <hr />

          <h3>📄 Complaint Summary</h3>
          <p>{aiResult.summary}</p>

          <h3>⚠ Severity</h3>

          <p>
            <span
              className={
                aiResult.severity === "High"
                  ? "status-closed"
                  : aiResult.severity === "Medium"
                  ? "status-progress"
                  : "status-open"
              }
            >
              {aiResult.severity}
            </span>
          </p>

          <h3>🔍 Possible Root Cause</h3>

          <p>{aiResult.root_cause}</p>

          <h3>✅ CAPA Recommendations</h3>

          <ul>

            {Array.isArray(aiResult.capa) ? (
              aiResult.capa.map((item, index) => (
                <li key={index}>{item}</li>
              ))
            ) : (
              <li>{aiResult.capa}</li>
            )}

          </ul>

        </div>
      )}

    </div>
  );
}

export default App;
