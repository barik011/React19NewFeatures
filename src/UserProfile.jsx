import { useState } from "react"

export const UserProfile = () => {
    const [user,setUser]=useState({
        name:'Barik',
        age:41,
        email:'barik@gmail.com ',
        address:{
            city:'Purnea',
            state:'Bihar'
        }
    });

    const handleUser=()=>{
        setUser({
            ...user, 
            name:'Tarik',
            age:user.age+1
        })
    }
    const handleUserMultiple = ()=>{
        setUser(
            {
                ...user,
                name:'Rasikh',
                address:{
                    ...user.address,
                    city:'Araria'
                }
            }
        )
    }

    return <div>
        <h3>{user.name}</h3>
        <p>Age: {user.age}</p>
        <p>Email : {user.email}</p>
        <p>City : {user.address.city}</p>
        <p>State : {user.address.state}</p>
        <button onClick={handleUser}>Change User</button>
        <button onClick={handleUserMultiple}>Change User Multiple</button>
    </div>
}