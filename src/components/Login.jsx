import { useState } from "react";

function Login() {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [msg, setMsg] = useState("");

  let handleLogin = (e) => {
    e.preventDefault();
    setMsg("");

    if (!email || !password) {
      setMsg("Plese Enter your Email and Password");
      return;
    }

    let savedUser = JSON.parse(localStorage.getItem("userData"));

    if (!savedUser) {
      setMsg("No Signup!");
      return;
    }

    if (savedUser.email === email && savedUser.password === password) {
      setMsg("Login Succes!");
    } else {
      setMsg("Email or Password wrong");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-center">Login Form</h2>

      <form onSubmit={handleLogin} className="space-y-3">
        
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} /> 
        <input type="password" className="w-full border p-2 rounded" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {msg && <p className="text-red-600 text-sm">{msg}</p>}

        <button className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700">
          Login
        </button>
      </form>
    </div>
  );
}
export default Login;