import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import DisplayAllTodos from './DisplayAllTodos'
import Navbar from './Navbar'

function AddTodo() {

    if (!localStorage.getItem("login_user")) {
        return <Navigate to="/login" />
    }

    const [task, setTask] = useState("")
    const [refresh, setRefresh] = useState(false)

    const addTodo = async () => {

        if (task.trim() === "") return

        await fetch("http://localhost:3000/todos", {
            method: "POST",
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                task,
                isCompleted: false,
                date: new Date().toLocaleString(),
                user_id: localStorage.getItem("login_user")
            })
        })

        setTask("")
        setRefresh(!refresh)   // 🔥 triggers refresh
    }

    return (
        <>
            <Navbar />

            <div className="todo-input-section">
                <input
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter Task"
                />
                <button onClick={addTodo}>Add</button>
            </div>

            <DisplayAllTodos refresh={refresh} />
        </>
    )
}

export default AddTodo