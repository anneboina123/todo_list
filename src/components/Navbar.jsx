import { NavLink, useNavigate } from 'react-router-dom'

function Navbar() {

    const navigate = useNavigate()

    const styles = ({ isActive }) => ({
        color: isActive ? "black" : "blue",
        marginRight: "10px"
    })

    const logout = () => {
        localStorage.removeItem("login_user")
        navigate("/login")
    }

    return (
        <nav>
            <NavLink to="/" style={styles}>All</NavLink>
            <NavLink to="/pending" style={styles}>Pending</NavLink>
            <NavLink to="/completed" style={styles}>Completed</NavLink>
            <button onClick={logout}>Logout</button>
        </nav>
    )
}

export default Navbar