import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Login() {

    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState(false)

    const handleSubmit = async (e) => {

        e.preventDefault()

        let res = await fetch(
            `http://localhost:3000/users?email=${email}`
        )

        let data = await res.json()

        if (data.length > 0 && password === data[0].password) {
            localStorage.setItem("login_user", data[0].id)
            navigate("/")
        } else {
            setError(true)
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p style={{ color: "red" }}>Invalid Credentials</p>}

            <button type="submit">Login</button>

            <p>Don't have account?
                <Link to="/register"> Register</Link>
            </p>
        </form>
    )
}

export default Login