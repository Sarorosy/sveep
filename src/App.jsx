import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './components/Home';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import PublicLogin from './components/PublicLogin';
import StudentLogin from './components/StudentLogin';
import CollegeLogin from './components/CollegeLogin';
import DepartmentLogin from './components/DepartmentLogin';
import CitizenDashboard from './components/CitizenDashboard';
import StudentLayout from "./layouts/StudentLayout";
import StudentDashboard from "./components/StudentDashboard";
import UploadActivity from "./components/UploadActivity";
import './App.css';
import MyActivities from "./components/MyActivities";
import ActivityDetail from "./components/ActivityDetail";
import QuizPage from "./components/QuizPage";
import CertificateDownload from "./components/CertificateDownload";

import CollegeLayout from "./layouts/CollegeLayout";
import CollegeDashboard from "./components/CollegeDashboard";
import CollegeStudents from "./components/CollegeStudents";
import CollegeActivities from "./components/CollegeActivities";

import DepartmentLayout from "./layouts/DepartmentLayout";
import DepartmentDashboard from "./components/DepartmentDashboard";
import DepartmentUploadActivity from "./components/DepartmentUploadActivity";
import DepartmentActivities from "./components/DepartmentActivities";
import DepartmentActivityDetail from "./components/DepartmentActivityDetail";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery/:tabId" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/public-login" element={<PublicLogin />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/college-login" element={<CollegeLogin />} />
        <Route path="/department-login" element={<DepartmentLogin />} />

        <Route path="/student" element={<StudentLayout />}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="upload-activity" element={<UploadActivity />} />
          <Route path="activities" element={<MyActivities />} /> {/* Placeholder */}
          <Route path="quiz" element={<QuizPage />} /> {/* Placeholder */}
          <Route path="certificates" element={<CertificateDownload />} /> {/* Placeholder */}
          <Route path="profile" element={<StudentDashboard />} /> {/* Placeholder */}
          <Route path="activity/:activityId" element={<ActivityDetail />} />
        </Route>

        <Route path="/college" element={<CollegeLayout />}>
          <Route path="dashboard" element={<CollegeDashboard />} />
          <Route path="students" element={<CollegeStudents />} />
          <Route path="activities" element={<CollegeActivities />} />
        </Route>

        <Route path="/department" element={<DepartmentLayout />}>
          <Route path="dashboard" element={<DepartmentDashboard />} />
          <Route path="upload-activity" element={<DepartmentUploadActivity />} />
          <Route path="activities" element={<DepartmentActivities />} />
          <Route path="activity/:activityId" element={<DepartmentActivityDetail />} />
        </Route>

        <Route path="/citizen/dashboard" element={<CitizenDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
