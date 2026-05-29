import { useState, useEffect } from "react";
import EmployeeRow from "./EmployeeRow";

function Employees({ media }) {

  const [employees, setEmployees] =
    useState([
      {
        id: 1,
        name: "Rahul",
        salary: 85000,
        gender: "Male",
        distance: 0,
        updated: new Date(),
      },

      {
        id: 2,
        name: "Priya",
        salary: 45000,
        gender: "Female",
        distance: 0,
        updated: new Date(),
      },
    ]);

  /* DISTANCE AUTO UPDATE */

  useEffect(() => {

    const timer = setInterval(() => {

      setEmployees((oldData) =>
        oldData.map((emp) => ({
          ...emp,
          distance:
            emp.distance + 80,
          updated: new Date(),
        }))
      );

    }, 120000);

    return () => clearInterval(timer);

  }, []);

  /* ADD EMPLOYEE */

  const addEmployee = () => {

    let newEmployee = {
      id: Date.now(),
      name: "New Employee",
      salary: 10000,
      gender: "Male",
      distance: 0,
      updated: new Date(),
    };

    setEmployees([
      ...employees,
      newEmployee,
    ]);
  };

  /* UPDATE EMPLOYEE */

  const updateEmployee = (
    id,
    field,
    value
  ) => {

    const updatedData =
      employees.map((emp) => {

        if (emp.id === id) {

          return {
            ...emp,
            [field]: value,
            updated: new Date(),
          };
        }

        return emp;
      });

    setEmployees(updatedData);
  };

  /* DELETE */

  const deleteEmployee = (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this employee record?"
      );

    if (confirmDelete) {

      const filteredData =
        employees.filter(
          (emp) => emp.id !== id
        );

      setEmployees(filteredData);
    }
  };

  /* COPY */

  const copyEmployee = (emp) => {

    const confirmCopy =
      window.confirm(
        "Are you sure you want to copy this employee record?"
      );

    if (confirmCopy) {

      const copiedEmployee = {
        ...emp,
        id: Date.now(),
        updated: new Date(),
      };

      setEmployees([
        ...employees,
        copiedEmployee,
      ]);
    }
  };

  return (
    <div
      className="employee-section"
      style={{
        backgroundImage: media
          ? `url(${media})`
          : "none",
      }}
    >

      <button
        className="add-btn"
        onClick={addEmployee}
      >
        Add Employee
      </button>

      <table className="employee-table">

        <thead>

          <tr>
            <th>Name</th>
            <th>Salary</th>
            <th>Gender</th>
            <th>Distance</th>
            <th>Updated Time</th>
            <th>Actions</th>
          </tr>

        </thead>

        <tbody>

          {employees.map((emp) => (

            <EmployeeRow
              key={emp.id}
              emp={emp}
              updateEmployee={
                updateEmployee
              }
              deleteEmployee={
                deleteEmployee
              }
              copyEmployee={
                copyEmployee
              }
            />

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Employees;