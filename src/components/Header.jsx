import { useNavigate } from "react-router-dom";

function Header() {

  const navigate = useNavigate();

  const user =
    localStorage.getItem("user");

  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="header">

      <div className="logo">

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="logo"
        />

        <span>
          Murata Business
        </span>

      </div>

      <div className="header-right">

        <span>
          👤 {user}
        </span>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Header;