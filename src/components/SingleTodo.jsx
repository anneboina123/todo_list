import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Navbar from './Navbar'

function SingleTodo() {

    const { id } = useParams()
    const [todo, setTodo] = useState({})

    useEffect(() => {
        async function fetchData() {
            let res = await fetch(`http://localhost:3000/todos/${id}`)
            let data = await res.json()
            setTodo(data)
        }
        fetchData()
    }, [id])

    return (
        <>
            <Navbar />
            <h2>{todo.task}</h2>
            <p>{todo.date}</p>
            <p>Status: {todo.isCompleted ? "Completed" : "Pending"}</p>
        </>
    )
}

export default SingleTodo