import { useState } from "react"
import { useTodo } from "../contexts"


function InputForm() {

  const [todo, setTodo] = useState('')

  const {addTodo}=useTodo()

  const add=(e)=>{
    e.preventDefault()
    if(!todo)return
    addTodo({todo,completed:false})
    setTodo('')
  }

  return (
    <div>
      <form onSubmit={add} >
        <input type="text " className="text-black outline-none w-[550px] mr-2 rounded-sm p-[5px]" placeholder='Write Todos..' value={todo} onChange={(e)=>setTodo(e.target.value)}/>
        <button type='submit' className="bg-green-700 p-[5px] w-[75px] rounded" >Add</button>
      </form>
    </div>
  )
}

export default InputForm
