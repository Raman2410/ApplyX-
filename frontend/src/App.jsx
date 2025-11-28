import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import ResumeUploadPage from "./pages/ResumeUploadPage";
import ResumeListPage from "./pages/ResumeListPage";
import JobFormPage from "./pages/JobFormPage";
import JobListPage from "./pages/JobListPage";
import ATSResultsPage from "./pages/ATSResultsPage";
import InterviewSchedulerPage from "./pages/InterviewSchedulerPage";
import InterviewListPage from "./pages/InterviewListPage";
import ProfilePage from "./pages/ProfilePage";
import JobOpeningsPage from "./pages/JobOpeningsPage";
import JobOpeningDetailPage from "./pages/JobOpeningDetailPage";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resumes/upload"
            element={
              <ProtectedRoute>
                <ResumeUploadPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/resumes"
            element={
              <ProtectedRoute>
                <ResumeListPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs/new"
            element={
              <ProtectedRoute>
                <JobFormPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/jobs"
            element={
              <ProtectedRoute>
                <JobListPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/ats"
            element={
              <ProtectedRoute>
                <ATSResultsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interviews/schedule"
            element={
              <ProtectedRoute>
                <InterviewSchedulerPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/interviews"
            element={
              <ProtectedRoute>
                <InterviewListPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/job-openings"
            element={
              <ProtectedRoute>
                <JobOpeningsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/job-openings/:id"
            element={
              <ProtectedRoute>
                <JobOpeningDetailPage />
              </ProtectedRoute>
            }
          />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
