import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import EditModal from "./EditModal";
const AppointmentList = ({ refresh, setRefresh }) => {
  const [data, setData] = useState([]);
  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState(null);

  // ✅ Fetch data
  useEffect(() => {
    axios.get("http://localhost:5000/api/appointments")
      .then((res) => setData(res.data))
      .catch(() => toast.error("Error fetching data"));
  }, [refresh]);

  // ✅ Days calculation
  const daysLeft = (date) => {
    const today = new Date();
    const d = new Date(date);
    return Math.ceil((d - today) / (1000 * 60 * 60 * 24));
  };

  // ✅ Delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/appointments/${id}`);
      toast.success("Deleted");
      setRefresh((prev) => !prev);
    } catch {
      toast.error("Delete failed");
    }
  };

  // ✅ Edit
  const handleEdit = (item) => {
    setSelected(item);
    setShow(true);
  };

  return (
    <div className="card p-3 mt-3">
      <h5>Appointments</h5>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Days Left</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {data.map((a) => (
            <tr key={a.appointment_id}>
              <td>{a.patient_name}</td>
              <td>{a.doctor_name}</td>
              <td>{a.appointment_date}</td>
              <td>{daysLeft(a.appointment_date)}</td>

              <td>
                <span
                  className={`badge bg-${
                    a.status === "Completed"
                      ? "success"
                      : a.status === "Cancelled"
                      ? "danger"
                      : "warning"
                  }`}
                >
                  {a.status}
                </span>
              </td>

              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(a)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(a.appointment_id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ✅ Edit Modal */}
      <EditModal
        show={show}
        handleClose={() => setShow(false)}
        data={selected}
        refresh={refresh}
        setRefresh={setRefresh}
      />
    </div>
  );
};

export default AppointmentList;