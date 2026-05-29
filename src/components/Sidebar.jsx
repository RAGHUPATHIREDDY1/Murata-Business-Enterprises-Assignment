function Sidebar({ active, setActive }) {

  return (
    <div className="sidebar">

      <button
        className={
          active === "home"
            ? "active"
            : ""
        }
        onClick={() =>
          setActive("home")
        }
      >
        Home
      </button>

      <button
        className={
          active === "employees"
            ? "active"
            : ""
        }
        onClick={() =>
          setActive("employees")
        }
      >
        Employees
      </button>

    </div>
  );
}

export default Sidebar;