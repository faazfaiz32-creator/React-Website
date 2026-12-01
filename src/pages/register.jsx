import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <span>✦</span>
          Axiolance
        </div>

        <h1>Create Account</h1>
        <p className="auth-subtitle">
          Register to get started with Axiolance.
        </p>

        <form className="auth-form">
          <label>Full Name</label>
          <input
            type="text"
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Create a password"
            required
          />

          <label>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            required
          />

          <button type="submit" className="auth-button">
            Create Account
          </button>
        </form>

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Login here</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;