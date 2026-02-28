import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import Navbar from './Navbar'

function PendingTodos() {

  if (!localStorage.getItem("login_user")) {
    return <Navigate to="/login" />
  }

  const [todos, setTodos] = useState([])

  useEffect(() => {
    async function fetchData() {
      let user_id = localStorage.getItem("login_user")
      let res = await fetch(
        `http://localhost:3000/todos?user_id=${user_id}&isCompleted=false`
      )
      let data = await res.json()
      setTodos(data)
    }
    fetchData()
  }, [])

  
  async function toggleTodo(id) {
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ isCompleted: true })
    })

    
    setTodos(todos.filter(todo => todo.id !== id))
  }


  async function deleteTodo(id) {
    await fetch(`http://localhost:3000/todos/${id}`, {
      method: "DELETE"
    })

    setTodos(todos.filter(todo => todo.id !== id))
  }

  return (
    <>
      <Navbar />
      <h2>Pending Todos</h2>

      {todos.map((todo) => (
        <div className="todo-item" key={todo.id}>
          <span className="todo-text">{todo.task}</span>

          <div className="todo-actions">
            <button
              className="complete-btn"
              onClick={() => toggleTodo(todo.id)}
            >
              Complete
            </button>

            <button
              className="delete-btn"
              onClick={() => deleteTodo(todo.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </>
  )
}

export default PendingTodos