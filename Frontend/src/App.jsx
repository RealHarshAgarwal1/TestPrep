import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoutes from "./components/ProtectedRoutes";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Flashcard from "./pages/Flashcard";
import Quizzes from "./pages/Quizzes";

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
          <Route path="/dashboard" element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
          <Route path="/flashcard" element={<ProtectedRoutes><Flashcard /></ProtectedRoutes>} />
          <Route path="/quizzes" element={<ProtectedRoutes><Quizzes /></ProtectedRoutes>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
