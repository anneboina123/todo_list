import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from './Navbar'

function CompletedTodos() {

    if (!localStorage.getItem("login_user")) {
        return <Navigate to="/login" />
    }

    const [todos, setTodos] = useState([])

    useEffect(() => {
        async function fetchData() {
            let user_id = localStorage.getItem("login_user")
            let res = await fetch(
                `http://localhost:3000/todos?user_id=${user_id}&isCompleted=true`
            )
            let data = await res.json()
            setTodos(data)
        }
        fetchData()
    }, [])

    return (
        <>
            <Navbar />
            <h2>Completed Todos</h2>
            {todos.map(todo => (
                <h3 key={todo.id}>{todo.task}</h3>
            ))}
        </>
    )
}

export default CompletedTodos