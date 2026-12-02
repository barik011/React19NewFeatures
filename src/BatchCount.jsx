import { useState } from "react"

export const BatchCount = () => {

    const [count,setCount]=useState(0);
    const [name, setName] =  useState('')
    const [isActive, setIsActive] =  useState(false)


    console.log('OutSite Increment Function Count')
    const increment=()=>{
        
        setCount(prev=>prev+1);
        
        setCount(prev=>prev+5);
        
        setCount(prev=>prev+10);

        setName("Barik");

        setIsActive(true);
        
    }
    return (
    <div>
        <p>Count :{count}</p>
        <p>Name: {name}</p>
        <p>Status: {isActive?'Done':'Not Done'}</p>
        <button onClick={increment}>Count: {count}</button>
    </div>
    )
}