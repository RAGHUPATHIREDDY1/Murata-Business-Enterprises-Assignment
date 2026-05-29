import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const time = new Date().toLocaleString();

  const handleSubmit = (e) => {

    e.preventDefault();

    let nameRegex = /^[A-Za-z ]+$/;

    if (
      name.length < 3 ||
      !nameRegex.test(name)
    ) {
      alert("Enter Valid Name");
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      alert("Enter Valid Mobile Number");
      return;
    }

    localStorage.setItem("user", name);

    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <form
        className="login-box"
        onSubmit={handleSubmit}
      >

        <h2>Murata Business</h2>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Mobile Number"
          maxLength="10"
          value={mobile}
          onChange={(e) =>
            setMobile(
              e.target.value.replace(/\D/g, "")
            )
          }
        />

        <input
          type="text"
          value={time}
          readOnly
        />

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;