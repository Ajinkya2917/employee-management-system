import React, { useEffect, useState } from "react";
import axios from "axios";
import UpdateEmployee from "./UpdateEmployee";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/employees");

      console.log("API RESPONSE:", response.data);

      const data = response.data;

      // SAFELY extract array
      const list =
        (Array.isArray(data) && data) ||
        (Array.isArray(data.employees) && data.employees) ||
        (Array.isArray(data.content) && data.content) ||
        (Array.isArray(data.data) && data.data) ||
        [];

      setEmployees(list);
    } catch (err) {
      setError("Error fetching employee data");
    } finally {
      setLoading(false);
    }
  };

  const updateEmployee = (employeeId) => {
    setSelectedEmployeeId(employeeId);
    setShowModal(true);
  };

  const deleteEmployee = async (employeeId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmed) {
      try {
        await axios.delete(`/api/employees/${employeeId}`);
        alert("Employee deleted successfully");
        fetchEmployees();
      } catch (error) {
        console.error("Error deleting employee:", error);
        alert("Failed to delete employee");
      }
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleModalClose = () => {
    setShowModal(false);
    setSelectedEmployeeId(null);
  };

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error)
    return <div className="alert alert-danger text-center">{error}</div>;

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Employee List</h1>

      <button className="btn btn-primary mb-4" onClick={fetchEmployees}>
        Refresh Employee List
      </button>

      {employees.length === 0 ? (
        <p>No Employees found</p>
      ) : (
        <ul className="list-group">
          {employees.map((employee) => (
            <div key={employee.id} className="card mb-3">
              <div className="card-body">
                <h5 className="card-title">
                  {employee.firstName} {employee.lastName}
                </h5>
                <p className="mb-2 text-muted">{employee.email}</p>

                <div
                  className="button-container"
                  style={{ display: "flex", gap: "10px" }}
                >
                  <button
                    className="btn btn-primary"
                    onClick={() => updateEmployee(employee.id)}
                  >
                    Update Employee
                  </button>

                  <button
                    className="btn btn-danger"
                    onClick={() => deleteEmployee(employee.id)}
                  >
                    Delete Employee
                  </button>
                </div>
              </div>
            </div>
          ))}
        </ul>
      )}

      {/* UPDATE MODAL */}
      {showModal && (
        <UpdateEmployee
          employeeId={selectedEmployeeId}
          onClose={handleModalClose}
          onUpdate={fetchEmployees}
        />
      )}
    </div>
  );
};

export default EmployeeList;
