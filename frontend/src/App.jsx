
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

function App() {

  const [student, setStudent] = useState(() => {
    const savedStudent = localStorage.getItem("student");
    return savedStudent ? JSON.parse(savedStudent) : null;
  });

  const handleLogin = (studentData) => {
    localStorage.setItem("student", JSON.stringify(studentData));
    setStudent(studentData);
  };

  const handleLogout = () => {
    localStorage.removeItem("student");
    setStudent(null);
  };

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={
            <div>
              {student ? (
                <Dashboard
                  student={student}
                  onLogout={handleLogout}
                />
              ) : (
                <div className="auth-page">
                  <div className="welcome-section">
                    <h1>Welcome to SkillBridge</h1>
                    <p>
                      Connect your skills with opportunities.
                      Learn, grow and build your future with mentors.
                    </p>
                  </div>

                  <div className="auth-container">
                    <Register />
                    <Login onLogin={handleLogin} />
                  </div>
                </div>
              )}
            </div>
          }
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/reset-password"
          element={<ResetPassword />}
        />

      </Routes>
    </BrowserRouter>
  );
  
}

export default App;
