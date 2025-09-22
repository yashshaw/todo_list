import React, {useState} from 'react'
import axios from 'axios';
import '../App.css';

const Create = () => {
    const [task, setTask] = useState("");
    const handleAdd = () => {
        axios.post("http://localhost:3001/add", {task: task})
        .then(result => {location.reload()})
        .catch(err => console.log(err));
    }
  return (
    <>
        <input type='text' placeholder='Add Task...' onChange={(e) => setTask(e.target.value)} />
        <button onClick={handleAdd}>Add</button>
    </>
  )
}

export default Create