
import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./MyRequests.css";

function MyRequests({ student, refreshTrigger }) {
  const [requests, setRequests] = useState([]);

  const fetchRequests = async () => {
    try {
      const response = await API.get(
        `/mentor-requests/student/${student.id}`
      );
      setRequests(response.data);
    } catch (error) {
      console.error("Error fetching requests:", error);
    }
  };

  useEffect(() => {
  if (student && student.id) {
    fetchRequests();
  }
}, [student, refreshTrigger]);

  const cancelRequest = async (id) => {
    try {
      await API.delete(`/mentor-requests/${id}`);
      alert("Request cancelled successfully!");
      fetchRequests();
    } catch (error) {
      alert("Unable to cancel request!");
    }
  };

  const getStatusMessage = (status) => {
    if (status === "PENDING") {
      return "Waiting for mentor response";
    } else if (status === "APPROVED") {
      return "Your request has been approved!";
    } else if (status === "REJECTED") {
      return "Your request has been rejected.";
    }
    return status;
  };

  const getStatusClass = (status) => {
    if (status === "PENDING") return "pending";
    if (status === "APPROVED") return "approved";
    if (status === "REJECTED") return "rejected";
    return "";
  };

  return (
    <div className="requests-section">
      <div className="section-heading">
        <div>
          <span className="section-label">YOUR CONNECTIONS</span>
          <h2>My Requests</h2>
          <p>Track your mentorship requests and their status.</p>
        </div>
        <div className="section-icon">📩</div>
      </div>

      <div className="requests-count">
        <span className="count-icon">📋</span>
        <div>
          <strong>{requests.length}</strong>
          <p>Total Requests</p>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="requests-empty">
          <div className="empty-icon">📭</div>
          <h3>No mentor requests yet</h3>
          <p>Explore mentors and send a request to get started.</p>
        </div>
      ) : (
        <div className="requests-grid">
          {requests.map((request) => (
            <div className="request-card" key={request.id}>
              <div className="request-card-top">
                <h3>Request #{request.id}</h3>
                <span
                  className={`status-badge ${getStatusClass(
                    request.status
                  )}`}
                >
                  {request.status}
                </span>
              </div>

              <div className="request-detail">
                <span>Mentor ID</span>
                <strong>{request.mentorId}</strong>
              </div>

              <div className="request-message">
                <span>Message</span>
                <p>{request.message}</p>
              </div>

              <p className="request-status-message">
                {getStatusMessage(request.status)}
              </p>

              {request.status === "PENDING" && (
                <button
                  className="cancel-request-btn"
                  onClick={() => cancelRequest(request.id)}
                >
                  Cancel Request
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRequests;
