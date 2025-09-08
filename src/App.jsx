// App.jsx
import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Spinner from "./components/Spinner/Spinner";
import ProtectedRoute from "./routes/ProtectedRoutes";
import PublicRoute from "./routes/PublicRoutes";
import EditSchool from "./pages/Schools/EditSchool";



// ✅ Lazy imports
const DashboardLayout = lazy(() => import("./layout/DashboardLayout"));
const Login = lazy(() => import("./pages/Login/Login"));
const AddSchool = lazy(() => import("./pages/Schools/AddSchool"));
const Schools = lazy(() => import("./pages/Schools/Schools"));
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"));

function App() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          <Spinner size="lg" color="blue" />
          <span className="ml-3 text-blue-600 font-medium">Loading...</span>
        </div>
      }
    >
      <Routes>
        {/* Public routes (accessible only if NOT logged in) */}
        <Route element={<PublicRoute />}>
          <Route path="/" element={<Login />} />
        </Route>

        {/* Protected routes (require login) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="schools" element={<Schools />} />
            <Route path="schools/add" element={<AddSchool />} />
            <Route path="schools/edit_school/:id" element={<EditSchool />} />
          </Route>
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
