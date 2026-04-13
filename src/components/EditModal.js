import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import axios from "axios";
import { toast } from "react-toastify";

const EditModal = ({ show, handleClose, data, refresh, setRefresh }) => {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (data) setForm(data);
  }, [data]);

  const handleUpdate = async () => {
    try {
      await axios.put(
  `http://localhost:5000/api/appointments/${form.appointment_id}`,
  form
     );


      toast.success("Updated Successfully");
      setRefresh(!refresh);
      handleClose();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Appointment</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Control className="mb-2"
            value={form.patient_name || ""}
            onChange={e => setForm({...form, patient_name: e.target.value})} />

          <Form.Control className="mb-2"
            value={form.doctor_name || ""}
            onChange={e => setForm({...form, doctor_name: e.target.value})} />

          <Form.Control type="date" className="mb-2"
            value={form.appointment_date || ""}
            onChange={e => setForm({...form, appointment_date: e.target.value})} />

          <Form.Control type="time" className="mb-2"
            value={form.appointment_time || ""}
            onChange={e => setForm({...form, appointment_time: e.target.value})} />

          <Form.Control className="mb-2"
            value={form.reason || ""}
            onChange={e => setForm({...form, reason: e.target.value})} />

          <Form.Select className="mb-2"
            value={form.status || "Scheduled"}
            onChange={e => setForm({...form, status: e.target.value})}>
            <option>Scheduled</option>
            <option>Completed</option>
            <option>Cancelled</option>
          </Form.Select>

          <Form.Control type="number" className="mb-2"
            value={form.fee || ""}
            onChange={e => setForm({...form, fee: e.target.value})} />
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>Close</Button>
        <Button variant="success" onClick={handleUpdate}>Update</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EditModal;