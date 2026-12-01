import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">
          <span>✦</span>
          MyWebsite
        </div>

        <h1>Welcome Back!</h1>
        <p className="auth-subtitle">
          Login to continue to your account.
        </p>

        <form className="auth-form">
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <div className="forgot-password">
            <a href="#">Forgot Password?</a>
          </div>

          <button type="submit" className="auth-button">
            Login
          </button>
        </form>

        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Register here</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;