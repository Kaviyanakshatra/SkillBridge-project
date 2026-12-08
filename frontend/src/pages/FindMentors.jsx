
import { useEffect, useState } from "react";
import API from "../services/api";

function FindMentors({ student, onRequestSent }) {
  const [mentors, setMentors] = useState([]);

  // Fetch all mentors
  const fetchMentors = async () => {
    try {
      const response = await API.get("/mentors");
      setMentors(response.data);
    } catch (error) {
      alert("Unable to load mentors!");
    }
  };

  useEffect(() => {
    fetchMentors();
  }, []);

  // Delete Mentor
  const handleDelete = async (id) => {
    try {
      await API.delete(`/mentors/${id}`);

      alert("Mentor deleted successfully!");

      fetchMentors();
    } catch (error) {
      alert("Unable to delete mentor!");
    }
  };

  // Send Mentorship Request
  const handleRequest = async (mentorId) => {
    try {
      await API.post("/mentor-requests", {
        studentId: student.id,
        mentorId: mentorId,
        message: "I would like to learn from you. Please guide me."
      });

      alert("Mentorship request sent successfully!");
      onRequestSent();
    } catch (error) {
      alert("Unable to send mentorship request!");
    }
  };

  return (
    <div className="mentors-section">
      <div className="section-heading">
        <div>
          <span className="section-label">CONNECT & LEARN</span>
          <h2>Find Mentors</h2>
          <p>
            Connect with experienced mentors and grow your skills.
          </p>
        </div>

        <div className="section-icon">👨‍🏫</div>
      </div>

      <div className="mentors-count">
        <span className="count-icon">👥</span>
        <div>
          <strong>{mentors.length}</strong>
          <p>Available Mentors</p>
        </div>
      </div>

      {mentors.length === 0 ? (
        <div className="mentor-empty">
          <div className="empty-icon">🎓</div>
          <h3>No mentors available yet</h3>
          <p>New mentors will appear here when they become available.</p>
        </div>
      ) : (
        <div className="mentors-grid">
          {mentors.map((mentor) => (
            <div className="mentor-card" key={mentor.id}>
              <div className="mentor-card-top">
                <div className="mentor-avatar">
                  {mentor.name?.charAt(0).toUpperCase()}
                </div>

                <span className="mentor-badge">MENTOR</span>
              </div>

              <h3>{mentor.name}</h3>
              <p className="mentor-email">{mentor.email}</p>

              <div className="mentor-detail">
                <span>Expertise</span>
                <strong>{mentor.expertise}</strong>
              </div>

              <div className="mentor-detail">
                <span>Experience</span>
                <strong>{mentor.experience}</strong>
              </div>

              <p className="mentor-description">
                {mentor.description}
              </p>

              <div className="mentor-actions">
                <button
                  className="mentor-request-btn"
                  onClick={() => handleRequest(mentor.id)}
                >
                  Request Mentor
                </button>

                <button
                  className="mentor-delete-btn"
                  onClick={() => handleDelete(mentor.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FindMentors;
