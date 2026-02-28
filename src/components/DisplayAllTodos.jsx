import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function DisplayAllTodos({ refresh }) {

    const [todos, setTodos] = useState([])

    useEffect(() => {
        fetchTodos()
    }, [refresh])   // 🔥 Runs when refresh changes

    const fetchTodos = async () => {
        let user_id = localStorage.getItem("login_user")
        let res = await fetch(`http://localhost:3000/todos?user_id=${user_id}`)
        let data = await res.json()
        setTodos(data)
    }

    const deleteTodo = async (id) => {
        await fetch(`http://localhost:3000/todos/${id}`, {
            method: "DELETE"
        })
        fetchTodos()   // refresh list
    }

    const toggleComplete = async (id) => {

        let res = await fetch(`http://localhost:3000/todos/${id}`)
        let data = await res.json()

        await fetch(`http://localhost:3000/todos/${id}`, {
            method: "PUT",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                ...data,
                isCompleted: !data.isCompleted
            })
        })

        fetchTodos()   // refresh list
    }

    return (
        <>
            {todos.length === 0 ? (
                <h2>No Todos</h2>
            ) : (
                todos.map(todo => (
                    <div className="todo-item" key={todo.id}>

                        <Link to={`/todo/${todo.id}`}>
                            <span className="todo-text">{todo.task}</span>
                        </Link>

                        <div className="todo-actions">
                            <button
                                className="complete-btn"
                                onClick={() => toggleComplete(todo.id)}
                            >
                                {todo.isCompleted ? "Completed" : "Mark Complete"}
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => deleteTodo(todo.id)}
                            >
                                Delete
                            </button>
                        </div>

                    </div>
                ))
            )}
        </>
    )
}

export default DisplayAllTodos