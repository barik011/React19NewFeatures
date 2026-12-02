import { useState } from "react"

export const TodoList = () => {
    const [todo, setTodo] = useState(
        [
            { id: 1, title: 'Ttitle Name 1', status: true },
            { id: 2, title: 'Ttitle Name 2', status: false },
            { id: 3, title: 'Ttitle Name 3', status: true }
        ]
    )

    const addItem = () => {
        const addNew = {
            id: Date.now(),
            title: "Title Add New",
            status: true
        }

        setTodo([...todo, addNew]);
    }

    const deleteTodo = (id) => {
        console.log(id)
        const fltData = todo.filter(m => m.id !== id);
        setTodo(fltData);
    }
    const lineThrough=(id)=>{
        debugger;
        setTodo(todo.map(m=>{
           if( m.id===id){
                return {...m, status:!m.status}
           }
        return m
        
        }))
    }

    return <div>
        <ul>
            {todo.map((item) => {
                return <li key={item.id}>
                     <span style={{ textDecoration: item.status ? 'line-through' : 'none' }} >{item.title + item.id} </span>                      
                     <button onClick={()=> lineThrough(item.id)}>{item.status?'Done':'Undo'}</button>
                     <button onClick={() => deleteTodo(item.id)}>Delete</button>
                     </li>
            })}
            <li><button onClick={addItem}>Add Item</button></li>
        </ul>
    </div>
}