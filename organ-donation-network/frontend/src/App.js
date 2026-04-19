import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import HospitalDashboard from "./pages/HospitalDashboard";
import DonorDashboard from "./pages/DonorDashboard";
import RecipientDashboard from "./pages/RecipientDashboard";
import "./App.css";

function AppContent() {
  const { currentUser } = useApp();
  const role = currentUser?.role;

  return (
    <>
      <Navbar />
      {!currentUser && <LoginPage />}
      {role === "hospital"  && <HospitalDashboard />}
      {role === "donor"     && <DonorDashboard />}
      {role === "recipient" && <RecipientDashboard />}
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
