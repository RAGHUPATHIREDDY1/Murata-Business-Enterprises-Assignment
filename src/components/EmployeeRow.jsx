import { useState } from "react";

function EmployeeRow({
  emp,
  updateEmployee,
  deleteEmployee,
  copyEmployee,
}) {

  const [isEditing, setIsEditing] =
    useState(false);

  /* SALARY FORMAT */

  const formatSalary = (salary) => {

    return Number(salary)
      .toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
      });
  };

  /* DISTANCE FORMAT */

  const formatDistance = (distance) => {

    if (distance >= 2000) {

      return (
        (distance / 1000).toFixed(1) +
        " km"
      );
    }

    return distance + " m";
  };

  /* EDIT */

  const handleEdit = () => {

    setIsEditing(!isEditing);
  };

  return (
    <tr>

      {/* NAME */}

      <td>

        <input
          type="text"
          value={emp.name}
          disabled={!isEditing}
          onChange={(e) =>
            updateEmployee(
              emp.id,
              "name",
              e.target.value
            )
          }
        />

      </td>

      {/* SALARY */}

      <td>

        <input
          type="number"
          value={emp.salary}
          disabled={!isEditing}
          style={{
            color:
              emp.salary > 80000
                ? "red"
                : "black",

            fontWeight:
              emp.salary > 80000
                ? "bold"
                : "normal",
          }}
          onChange={(e) =>
            updateEmployee(
              emp.id,
              "salary",
              e.target.value
            )
          }
        />

        <p>
          {formatSalary(emp.salary)}
        </p>

      </td>

      {/* GENDER */}

      <td>

        <select
          value={emp.gender}
          disabled={!isEditing}
          onChange={(e) =>
            updateEmployee(
              emp.id,
              "gender",
              e.target.value
            )
          }
        >
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

      </td>

      {/* DISTANCE */}

      <td
        className={
          emp.distance > 2000
            ? "blink"
            : ""
        }
      >
        {formatDistance(emp.distance)}
      </td>

      {/* UPDATED TIME */}

      <td>
        {new Date(
          emp.updated
        ).toLocaleString()}
      </td>

      {/* ACTIONS */}

      <td className="action-buttons">

        <button onClick={handleEdit}>

          {isEditing
            ? "Save"
            : "Edit"}

        </button>

        <button
          onClick={() =>
            copyEmployee(emp)
          }
        >
          Copy
        </button>

        <button
          onClick={() =>
            deleteEmployee(emp.id)
          }
        >
          Delete
        </button>

      </td>

    </tr>
  );
}

export default EmployeeRow;