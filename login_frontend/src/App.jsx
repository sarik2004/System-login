import React from "react";
import { Routes, Route } from "react-router-dom";
import UserRegister from "./components/UserRegister";
import UserLogin from "./components/Userlogin";
import Dashbord from "./components/page/Dashbort";
import ProtectedRoute from "./components/protecRouts/ProtecedRoutes";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<UserLogin />} />
      <Route path="/register" element={<UserRegister />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashbord />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
};

export default App;
