import { TodoProvider } from "./contexts"
import { useState ,useEffect} from "react"
import InputForm from "./components/InputForm"
import Todoitem from "./components/Todoitem"

function App() {

  const [todos, setTodos] = useState([])

  const addTodo = (todo) => {
    setTodos((prev) => [{ id: Date.now(), ...todo }, ...prev])
  }

  const updateTodo = (id, todo) => {
    setTodos((prev) => prev.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo)))
  }

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((Todo) => Todo.id !== id))
  }

  const toggleComplete = (id) => {
    setTodos((prev) => prev.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos"))

    if (todos && todos.length > 0) {
      setTodos(todos)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])

  return (
    <TodoProvider value={{ todos, addTodo, updateTodo, deleteTodo, toggleComplete }}>
      <div className="flex justify-center w-screen h-screen">
        <div className="container flex flex-col justify-center items-center  gap-5 bg-slate-600 w-screen h-screen text-white">
          <div className="header"><h1 className="text-4xl font-semibold">Manage Your Todos</h1></div>
          <div className="form">
            <InputForm />
          </div>
          <div className="Todo-items w-[650px] h-screen">
            {
              todos.map((todo)=>
                <div key={todo.id} className="mb-1">
                  <Todoitem todo={todo}/>
                </div>
              )
            }
          </div>
        </div>
      </div>
    </TodoProvider>
  )
}

export default App
