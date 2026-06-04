import { useState } from "react"
import { useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = () => {
    if (email === "admin@example.com" && password === "123456") {
      localStorage.setItem("isLoggedIn", "true")
      navigate("/dashboard")
    } else {
      alert("Invalid email or password")
    }
  }

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="w-100 text-center">
        <h1 className="text-2xl tracking-[0.3em] mb-10">LOGIN</h1>

        {/* Email */}
        <div className="text-left mb-5">
          <label className="text-xs tracking-[0.2em]">EMAIL</label>
          <input
            type="email"
            className="w-full mt-2 p-3 border border-gray-300 focus:outline-none"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* Password */}
        <div className="text-left mb-5">
          <div className="flex justify-between text-xs">
            <label className="tracking-[0.2em]">PASSWORD</label>
            <span className="cursor-pointer">Forgot password?</span>
          </div>

          <input
            type="password"
            className="w-full mt-2 p-3 border border-gray-300 focus:outline-none"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleLogin}
          className="w-full py-3 bg-black text-white tracking-[0.3em] hover:opacity-90"
        >
          SIGN IN
        </button>

        <p className="mt-5 cursor-pointer">Create account</p>
      </div>
    </div>
  )
}