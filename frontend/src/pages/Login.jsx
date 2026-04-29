import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

//   return (
//     <div className="flex h-screen items-center justify-center">
//       <div className="p-6 bg-white shadow rounded">
//         <h2 className="text-xl mb-4">Login</h2>
//         <input
//           className="border p-2 w-full mb-2"
//           placeholder="Email"
//           onChange={(e) => setEmail(e.target.value)}
//         />
//         <input
//           className="border p-2 w-full mb-2"
//           type="password"
//           placeholder="Password"
//           onChange={(e) => setPassword(e.target.value)}
//         />
//         <button
//           className="bg-blue-500 text-white px-4 py-2 w-full"
//           onClick={handleLogin}
//         >
//           Login
//         </button>
//       </div>
//     </div>
//   );
// }
return (
  <div className="min-h-screen bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
    <div className="bg-white p-8 rounded-2xl shadow-lg w-96">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-700">
        Welcome Back
      </h2>

      <input
        className="w-full p-3 mb-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="w-full bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-lg transition"
        onClick={handleLogin}
      >
        Login
      </button>
      <p className="text-sm mt-3 text-center">
  Don't have an account?{" "}
  <span
    className="text-blue-500 cursor-pointer"
    onClick={() => navigate("/signup")}
  >
    Signup
  </span>
</p>
    </div>
  </div>
);
}

export default Login;