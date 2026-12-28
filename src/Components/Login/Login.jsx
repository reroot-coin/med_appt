import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_URL } from "../../config";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showerr, setShowerr] = useState('')
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("auth-token")) {
      navigate("/");
    }
  }, []);

  const signin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });
      const data = await response.json();

      if (data.authtoken) {
        sessionStorage.setItem("auth-token", data.authtoken);
        sessionStorage.setItem("name", data.name);
        sessionStorage.setItem("email", data.email);
        sessionStorage.setItem("phone", data.phone);
        sessionStorage.setItem("role",data.role);
        navigate("/");
        window.location.reload();
      } else {
        if (data.errors) {
          for (const error of data.errors) {
            setShowerr(error.msg);
            setEmail('')
            setPassword('');
          }
        }else{
            setShowerr(data.error);
            setEmail('');
            setPassword('')
        }
      }
    } catch (e) {
      console.log("fetching error : " + e.message);
    }
  };

  return (
    <div className="container" style={{ marginTop: "5%;" }}>
      <div className="login-grid">
        <div className="login-text">
          <h1>Login</h1>
        </div>
        <div className="login-text1" style={{ textAlign: "left" }}>
          Are you a new member?{" "}
          <span>
            <Link to="/signup" style={{ color: "#2190FF" }}>
              {" "}
              Sign Up Here
            </Link>
          </span>
        </div>
        <div className="login-form">
          <form method="POST" onSubmit={signin}>
            <div className="form-group">
              <label for="email">Email</label>
              <input
                type="email"
                name="email"
                id="email"
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-control"
                placeholder="Enter your email"
                aria-describedby="helpId"
              />
              {showerr && <div className="err" style={{ color : "red" }}>{showerr}</div>}
            </div>

            <div className="form-group">
              <label for="password">Password</label>
              <input
                name="password"
                id="password"
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-control"
                placeholder="Enter your password"
                aria-describedby="helpId"
              />
              {showerr && <div className="err" style={{ color: "red" }}>{showerr}</div>}
            </div>

            <div className="btn-group">
              <button
                type="submit"
                className="btn btn-primary mb-2 mr-1 waves-effect waves-light"
              >
                Submit
              </button>
              <button
                type="reset"
                className="btn btn-danger mb-2 waves-effect waves-light"
              >
                Reset
              </button>
            </div>
            <div className="login-text">Forgot Password?</div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
