
import { Link } from "react-router";

function Login() {
  return (
    <div>
      <h2>Login</h2>

      <input type="email" placeholder="Email" /><br />
      <input type="password" placeholder="Password" /><br />

      <button>Login</button>

      <p>Don’t have an account?</p>
      <Link to="/register">Register</Link>
    </div>
  );
}

export default Login;
