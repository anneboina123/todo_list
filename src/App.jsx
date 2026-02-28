import { Routes, Route } from 'react-router-dom'
import AddTodo from './components/AddTodo'
import Login from './components/Login'
import Register from './components/Register'
import PendingTodos from './components/PendingTodos'
import CompletedTodos from './components/CompletedTodos'
import NoPageFound from './components/NoPageFound'
import SingleTodo from './components/SingleTodo'


function App() {
  return (
    <Routes>
      <Route path="/" element={<AddTodo />} />
      <Route path="/todo/:id" element={<SingleTodo />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/pending" element={<PendingTodos />} />
      <Route path="/completed" element={<CompletedTodos />} />
      <Route path="*" element={<NoPageFound />} />
    </Routes>
  )
}

export default App