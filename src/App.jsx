import { useState ,useEffect} from 'react'
import { PiNotepadDuotone } from "react-icons/pi";
import { MdDelete } from "react-icons/md";
import { MdModeEditOutline } from "react-icons/md";
import elmo from './assets/elmo.gif';
import { v4 as uuidv4 } from 'uuid';


function App() {
  const [todo, settodo] = useState("")
  const [todos, settodos] = useState([])
  const [completedonly, setcompletedonly] = useState(false)

  useEffect(() => {
    const handleEnter = (e) => {
      if (e.key === "Enter") {
        document.getElementById("btn").click();
      }
    };
    document.addEventListener("keydown", handleEnter);
    return () => document.removeEventListener("keydown", handleEnter);
  }, []);

  useEffect(() => {
    let storedtodos = localStorage.getItem("todos");
    if(storedtodos){
      settodos(JSON.parse(storedtodos))
    }
    
  }, [])

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  

  const handlechange = (e) => {
    settodo(e.target.value)
  }
  const handleadd = () => {
    if (!todo.trim()) return;
    settodos([...todos, { id: uuidv4(), text: todo ,completed: false }])
    settodo("")
  }
  const handleEdit = (id) => {
    const edit = todos.find(item => item.id == id)
    settodo(edit.text)
    settodos(todos.filter((e) => e.id !== id))
  }
  const handleDelete = (id) => {
    settodos(todos.filter((e) => e.id !== id))
  }
  const checkbox = (id) => {
    settodos(
      todos.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  }
  const togglecheck=()=>{
    setcompletedonly(!completedonly);
  }
  const visibletodos= completedonly?todos.filter(item=>item.completed):todos;

  return (
    <>
      <div className="body">
        <img className="bg-img" src={elmo} alt="Background" />
        <div className="container">
          <div className="upper">
            <div className='upper-upper'>
              <h1>Task-Manager</h1>
              <div className='upper-lower'>
              <input className='input'  type="text" value={todo} onChange={(e) => handlechange(e)} />
              <button id='btn'  onClick={handleadd}><PiNotepadDuotone /></button>
              </div>
            </div>
            <div className='upper-check'>
              <input className='check-box' checked={completedonly} onChange={togglecheck} type="checkbox" />
              Finished Tasks
            </div>
          </div>
          <div className="lower">
            {visibletodos.map((item) => (
              <div key={item.id} className="todo-item">

                <input className='check-box' type="checkbox" checked={item.completed} onChange={() => checkbox(item.id)} />
                <div style={{ textDecoration: item.completed ? "line-through" : "none" }} className="boxes">{item.text}</div>
                <button onClick={(e) => handleEdit(item.id)}><MdModeEditOutline /></button>
                <button onClick={(e) => handleDelete(item.id)}><MdDelete /></button>
              </div>
            ))}
          </div>

        </div>
      </div>

    </>
  )
}

export default App
