import React, { useState } from "react";
import axios from "axios";

const CreateEmployee = () => {
  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  const [message, setMessage] = useState("");

  const handleInputChanges = (e) => {
    const { name, value } = e.target;
    setEmployee({
      ...employee,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/employees", employee);

      setMessage("Employee Created Successfully!");

      // reset form
      setEmployee({ firstName: "", lastName: "", email: "" });

      // clear message automatically
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.error("BACKEND MESSAGE:", error.response?.data);
      console.error("Error creating employee:", error);
      setMessage("Error creating employee");

      setTimeout(() => setMessage(""), 3000);
    }
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Create New Employee</h1>

      <form onSubmit={handleSubmit} className="card p-4 shadow">
        <div className="mb-3">
          <label className="form-label">First Name:</label>
          <input
            type="text"
            className="form-control"
            name="firstName"
            value={employee.firstName}
            onChange={handleInputChanges}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Last Name:</label>
          <input
            type="text"
            className="form-control"
            name="lastName"
            value={employee.lastName}
            onChange={handleInputChanges}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email:</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={employee.email}
            onChange={handleInputChanges}
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Create Employee
        </button>
      </form>

      {message && (
        <div className="alert alert-info text-center mt-3">{message}</div>
      )}
    </div>
  );
};

export default CreateEmployee;
