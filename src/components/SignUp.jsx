import { useState } from "react";

function Signup() {
  let [fullName, setFullName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [confirmPassword, setConfirmPassword] = useState("");
  let [msg, setMsg] = useState("");

  let handleSignup = (e) => {
    e.preventDefault();
    setMsg("");

    if (!fullName || !email || !password || !confirmPassword) {
      setMsg("Fill the all requirements");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setMsg("Email not correct");
      return;
    }

    if (password.length < 6) {
      setMsg("password six digits up");
      return;
    }

    if (password !== confirmPassword) {
      setMsg("confirm your password");
      return;
    }

    let user = { fullName, email, password };
    localStorage.setItem("userData", JSON.stringify(user));

    setMsg("Signup complete Now you Login");

    setFullName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-xl font-semibold mb-4 text-center">Signup Form</h2>

      <form onSubmit={handleSignup} className="space-y-3">

        <input className="w-full border p-2 rounded" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <input className="w-full border p-2 rounded" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input type="password" className="w-full border p-2 rounded" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input type="password" className="w-full border p-2 rounded" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        {msg && <p className="text-blue-600 text-sm">{msg}</p>}

        <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
          Signup
        </button>
      </form>
    </div>
  );
}
export default Signup;