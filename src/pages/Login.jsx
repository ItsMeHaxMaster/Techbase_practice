import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    login("demoUser", "demo@example.com", "user");
    navigate("/cart");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-icon">🔐</div>
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Sign in to access your cart and checkout</p>
        </div>

        <div className="demo-info">
          <h3>Demo Account</h3>
          <p>
            <strong>Username:</strong> demoUser
          </p>
          <p>
            <strong>Email:</strong> demo@example.com
          </p>
          <p>
            <strong>Role:</strong> User
          </p>
        </div>

        <button onClick={handleLogin} className="login-btn">
          Login as Demo User
        </button>
      </div>
    </div>
  );
};

export default Login;
