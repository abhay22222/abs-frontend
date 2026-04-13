import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const AppointmentForm = ({ refresh, setRefresh }) => {
  const [form, setForm] = useState({
    patient_name: "",
    doctor_name: "",
    appointment_date: "",
    appointment_time: "",
    reason: "",
    fee: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.patient_name || !form.doctor_name) {
      toast.error("Required fields missing");
      return;
    }

    try {
   await axios.post("http://localhost:5000/api/appointments", form);
      toast.success("Appointment added");
    } catch (err) {
      toast.error("Error adding appointment");
    }
  };

  return (
    <div className="card p-3 mb-3">
      <h5>Add Appointment</h5>

      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Patient Name"
          onChange={e => setForm({...form, patient_name: e.target.value})} />

        <input className="form-control mb-2" placeholder="Doctor Name"
          onChange={e => setForm({...form, doctor_name: e.target.value})} />

        <input type="date" className="form-control mb-2"
          onChange={e => setForm({...form, appointment_date: e.target.value})} />

        <input type="time" className="form-control mb-2"
          onChange={e => setForm({...form, appointment_time: e.target.value})} />

        <input className="form-control mb-2" placeholder="Reason"
          onChange={e => setForm({...form, reason: e.target.value})} />

        <input type="number" className="form-control mb-2" placeholder="Fee"
          onChange={e => setForm({...form, fee: e.target.value})} />

        <button className="btn btn-primary w-100">Add</button>
      </form>
    </div>
  );
};

export default AppointmentForm;