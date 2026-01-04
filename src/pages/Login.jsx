import { useState } from "react";
import "../style/login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (phoneNumber !== "" && password !== "") {
      try {
        const response = await fetch("http://localhost:8080/auth/login", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ phoneNumber, password }),
        });
        const data = await response.json();
        const isAdmin = data.user.roles[0]?.authority;
        if (!response.ok) {
          throw new Error("Network response was not ok");
        } else {
          localStorage.setItem("token", data.accessToken);
          switch (isAdmin) {
            case "ADMIN":
              navigate("/admin");
              break;
            case "INTERPRETER":
              navigate("/interpreter");
              break;
            case "CLIENT":
              navigate("/client");
              break;
            default:
              navigate("/");
          }
        }
      } catch (err) {
        console.error("Login failed:", err);
      }
    }
  };

  return (
    <div className="ring-container">
      <div className="ring">
        <i style={{ "--clr": "#00ff0a" }}></i>
        <i style={{ "--clr": "#ff0057" }}></i>
        <i style={{ "--clr": "#fffd44" }}></i>

        <form className="login" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <div className="inputBx">
            <input
              type="text"
              placeholder="Phone number"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
          </div>

          <div className="inputBx">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="inputBx">
            <input type="submit" value="Sign in" />
          </div>

          <div className="links">
            <a href="#">Forget Password</a>
            <a href="/register">Signup</a>
          </div>
        </form>
      </div>
    </div>
  );
}
