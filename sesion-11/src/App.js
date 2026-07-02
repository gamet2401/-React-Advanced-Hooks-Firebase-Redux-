import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

const HomePage = () => <h2>Welcome to Home Page</h2>;
const Profile = () => <h2>My Profile Page (Protected)</h2>;
const LoginPage = () => <h2>Login Page</h2>;

const App = () => {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          {/* Default route */}
          <Route path="/" element={<HomePage />} />

          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
