
import { useEffect, useState } from "react";
import API from "../services/api";
import "../Dashboard.css";
import Navbar from "../Navbar";
import ExploreSkills from "./ExploreSkills";
import FindMentors from "./FindMentors";
import MyRequests from "./MyRequests";

function Dashboard({ student, onLogout }) {
  const [requestRefresh, setRequestRefresh] = useState(0);

  const [skills, setSkills] = useState([]);
  const [mentorsCount, setMentorsCount] = useState(0);
  const [requestsCount, setRequestsCount] = useState(0);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [skillsResponse, mentorsResponse, requestsResponse] =
          await Promise.all([
            API.get("/skills"),
            API.get("/mentors"),
            API.get(`/mentor-requests/student/${student.id}`)
          ]);

        setSkills(skillsResponse.data);
        setMentorsCount(mentorsResponse.data.length);
        setRequestsCount(requestsResponse.data.length);
      } catch (error) {
        console.error("Error loading dashboard summary:", error);
      }
    };

    if (student && student.id) {
      fetchDashboardData();
    }
  }, [student, requestRefresh]);

  return (
    <div className="dashboard-layout">
      <Navbar onLogout={onLogout} />

      <main className="dashboard-main">
        {/* Top Header */}
        <div className="dashboard-topbar">
          <div>
            <h1>Student Dashboard</h1>
            <div className="heading-underline"></div>
          </div>

          <div className="topbar-profile">
            <div className="topbar-avatar">
              {student.name?.charAt(0).toUpperCase()}
            </div>
            <span>{student.name}</span>
          </div>
        </div>

        {/* Welcome Banner */}
        <div className="dashboard-welcome">
          <div className="welcome-content">
            <h2>
              Welcome back, <span>{student.name}!</span>
            </h2>
            <p>
              Continue learning, explore new skills,
              and connect with mentors.
            </p>
          </div>

          <div className="welcome-illustration">🎓</div>
        </div>

        {/* Summary Cards */}
        <div className="dashboard-stats">
          <div className="stat-card skills-stat">
            <div className="stat-icon">{"</>"}</div>
            <div>
              <h3>Total Skills</h3>
              <strong>{skills.length}</strong>
            </div>
          </div>

          <div className="stat-card mentors-stat">
            <div className="stat-icon">👥</div>
            <div>
              <h3>Available Mentors</h3>
              <strong>{mentorsCount}</strong>
            </div>
          </div>

          <div className="stat-card requests-stat">
            <div className="stat-icon">📋</div>
            <div>
              <h3>Total Requests</h3>
              <strong>{requestsCount}</strong>
            </div>
          </div>
        </div>

        {/* Skills and Quick Actions */}
        <div className="dashboard-overview">
          <div className="overview-card">
            <div className="overview-card-heading">
              <h2>⭐ Your Skills</h2>
              <a href="#skills">View All →</a>
            </div>

            <div className="skill-tags">
              {skills.length === 0 ? (
                <p>No skills added yet.</p>
              ) : (
                skills.slice(0, 4).map((skill) => (
                  <span key={skill.id}>
                    {skill.name || skill.skillName}
                  </span>
                ))
              )}
            </div>

            <a href="#skills" className="add-skill-link">
              + Add New Skill
            </a>
          </div>

          <div className="overview-card">
            <div className="overview-card-heading">
              <h2>👥 Quick Actions</h2>
            </div>

            <div className="quick-actions">
              <a href="#mentors" className="quick-action mentor-action">
                <span>🔍</span>
                Find Mentors
              </a>

              <a href="#requests" className="quick-action request-action">
                <span>📋</span>
                View My Requests
              </a>

              <a href="#skills" className="quick-action skill-action">
                <span>🎓</span>
                Manage Skills
              </a>
            </div>
          </div>
        </div>

        {/* Profile */}
        <div className="dashboard-profile-card" id="profile">
          <div className="profile-heading">
            <div className="profile-avatar">
              {student.name?.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3>My Profile</h3>
              <p>Your personal information</p>
            </div>
          </div>

          <div className="student-info">
            <b>Student ID</b>
            <span>{student.id}</span>
          </div>

          <div className="student-info">
            <b>Name</b>
            <span>{student.name}</span>
          </div>

          <div className="student-info">
            <b>Email</b>
            <span>{student.email}</span>
          </div>

          <div className="student-info">
            <b>Phone</b>
            <span>{student.phone || "Not provided"}</span>
          </div>
        </div>

        {/* Existing Functional Sections */}
        <section id="skills" className="dashboard-section">
          <ExploreSkills />
        </section>

        <section id="mentors" className="dashboard-section">
          <FindMentors
            student={student}
            onRequestSent={() =>
              setRequestRefresh((prev) => prev + 1)
            }
          />
        </section>

        <section id="requests" className="dashboard-section">
          <MyRequests
            student={student}
            refreshTrigger={requestRefresh}
          />
        </section>

        {/* Footer Banner */}
        <div className="dashboard-footer-banner">
          🏆 Dream Big. Learn More. Achieve More.
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
