import React, { useEffect, useState } from 'react'
import Create from './Create'
import axios from 'axios';
import { BsCircleFill, BsFillCheckCircleFill, BsFillTrashFill } from 'react-icons/bs';

const Home = () => {
    const [todo, setTodo] = useState([]);
    useEffect(() => {
        axios.get("http://localhost:3001/get").
        then(result => setTodo(result.data)).
        catch(err => console.log(err));

    }, [])

    const handleEdit = (id) => {
        axios.put("http://localhost:3001/update/"+ id).
        then(result => {location.reload()}).
        catch(err => console.log(err));
    }

    const handleDelete = (id) => {
        axios.delete("http://localhost:3001/delete/"+ id).
        then(result => {location.reload()}).
        catch(err => console.log(err));
    }
  return (
    <>
        <h2>TODO LIST</h2>
        <Create />
        {
            todo.length === 0 ? <h3>No Records</h3> :
            todo.map(todo => (
                <div className='task'>
                    <div className='checkbox' onClick ={() => handleEdit(todo._id)}>
                        {todo.done ? 
                         <BsFillCheckCircleFill className='icon'/> :
                         <BsCircleFill className='icon'/>
                         }
                        <p className={todo.done ? "line-through" : "" }>{todo.task}</p> 

                    </div>
                    <BsFillTrashFill className='icon' onClick={() => handleDelete(todo._id)}/>
                </div>
            ))

        }

    </>

    )}
export default Home