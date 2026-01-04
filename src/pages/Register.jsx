import { useState } from "react";
// import "../style/login.css";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const initialData = {
    firstName: "",
    lastName: "",
    phoneNumber: "",
    password: "",
    roles: "",
  };
  const [data, setData] = useState(initialData);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      phoneNumber: data.phoneNumber,
      password: data.password,
      roles: String(data.roles),
    };
    try {
      console.log("Payload: ", payload);
      console.log("typeof roles:", typeof data.roles);
      console.log("roles value:", data.roles);
      const response = await fetch("http://localhost:8080/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        console.log("Backend error is ", res);
        throw new Error("Network response was not ok");
      } else {
        navigate("/login");
      }
    } catch (err) {
      console.error("Register failed:", err);
    }
  };

  return (
    <div className="ring-container">
      <div className="ring-reg">
        <i style={{ "--clr": "#00ff0a" }}></i>
        <i style={{ "--clr": "#ff0057" }}></i>
        <i style={{ "--clr": "#fffd44" }}></i>

        <form className="login" onSubmit={handleSubmit}>
          <h2>Register</h2>

          <div className="inputBx">
            <input
              type="text"
              placeholder="First Name"
              value={data.firstName}
              onChange={(e) => setData({ ...data, firstName: e.target.value })}
              required
            />
          </div>
          <div className="inputBx">
            <input
              type="text"
              placeholder="Last Name"
              value={data.lastName}
              onChange={(e) => setData({ ...data, lastName: e.target.value })}
              required
            />
          </div>
          <div className="inputBx">
            <input
              type="text"
              placeholder="Phone number"
              value={data.phoneNumber}
              onChange={(e) =>
                setData({ ...data, phoneNumber: e.target.value })
              }
              required
            />
          </div>

          <div className="inputBx">
            <input
              type="password"
              placeholder="Password"
              value={data.password}
              onChange={(e) => setData({ ...data, password: e.target.value })}
              required
            />
          </div>
          <div className="inputBx">
            <select
              value={data.roles}
              onChange={(e) =>
                setData((prev) => ({ ...prev, roles: String(e.target.value) }))
              }
              required
            >
              <option value="" disabled>
                Select role
              </option>
              <option value="INTERPRETER">Interpreter</option>
              <option value="CLIENT">Client</option>
            </select>
          </div>

          <div className="inputBx">
            <input type="submit" value="Sign Up" />
          </div>

          <div className="links">
            <a href="#">Forget Password</a>
            <a href="/login">Sign In</a>
          </div>
        </form>
      </div>
    </div>
  );
}
