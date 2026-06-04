import { useNavigate } from "react-router-dom"
import { useEffect } from "react"

export default function Dashboard() {
  const navigate = useNavigate()

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn")

    if (!isLoggedIn) {
      navigate("/login")
    }
  }, [navigate])

  const logout = () => {
    localStorage.removeItem("isLoggedIn")
    navigate("/login")
  }

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Dashboard</h1>
      <p>You are logged in</p>

      <button onClick={logout}>Logout</button>
    </div>
  )
}