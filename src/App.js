import React, { useState } from "react";
import "./App.css";

function App() {

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value
    });
  };

  const validateForm = () => {

    let newErrors = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {

    event.preventDefault();

    const validationErrors = validateForm();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert("Login Successful");
    }
  };

  return (

    <div className="container">

      <h1 id="loginHeading">Accessible Login</h1>

      <form onSubmit={handleSubmit} aria-labelledby="loginHeading">

        <div className="form-group">

          <label htmlFor="email">
            Email Address
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby="emailError"
          />

          {errors.email && (
            <span
              id="emailError"
              className="error"
              role="alert"
            >
              {errors.email}
            </span>
          )}

        </div>

        <div className="form-group">

          <label htmlFor="password">
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            aria-required="true"
            aria-invalid={errors.password ? "true" : "false"}
            aria-describedby="passwordError"
          />

          {errors.password && (
            <span
              id="passwordError"
              className="error"
              role="alert"
            >
              {errors.password}
            </span>
          )}

        </div>

        <button type="submit">
          Login
        </button>

      </form>

    </div>
  );
}

export default App;