import React, { useState } from "react";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Appointment Booking System</h2>

      <AppointmentForm refresh={refresh} setRefresh={setRefresh} />
      <AppointmentList refresh={refresh} />

      <ToastContainer />
    </div>
  );
}





export default App;