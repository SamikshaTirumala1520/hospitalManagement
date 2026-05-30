import { useEffect,useState } from "react"
function App() {
  const [tasks,setTasks] = useState([])
  const [text,setText] = useState("")

  useEffect(()=>{
    fetchTasks()
  },[])
  const fetchTasks=async()=>{
    const response=await fetch('http://localhost:3000/tasks')
    const data=await response.json()
    setTasks(data)
  }
  const addTask=async()=>{
    await fetch('http://localhost:3000/tasks',{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify({text})
    })
    setText("")
    fetchTasks()
  }
  return(
    <div style={{padding:"20px"}}>
      <h1>Task Manager </h1>
      <input 
      type="text" 
      value={text}
       onChange={(e)=>setText(e.target.value)}
       />
      <button onClick={addTask}>Add </button>
      {
        tasks.map(task=>(
          <p key={task.id}>{task.text}</p>
        ))
      }
      </div>    
  )
}

export default App;
    