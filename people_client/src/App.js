
//imports

import React, { useEffect, useState } from "react";
import axios from "axios";

// step 2: Backend API address
const API ="http://localhost:4000";

export default function App(){
  // State variable to store
  const[people,setPeople]=useState([]);
  const[form,setForm]=useState({name:"",age:""});

  async function load(){
    //Ask backend to give data
    const res =await axios.get(`${API}/`);
    setPeople(res.data);
  }
  useEffect(()=>{
    load();
  },[]);

  async function addPerson(e){
      e.preventDefault();

      if(!form.name || !form.age)
        return alert("Enter name and Age");

      const res = await axios.post(`${API}/`,
        {
           name:form.name,
           age:Number(form.age)
      });

      setPeople([...people,res.data]);
      setForm({name:"",age:""});
  }

  // Return
  return(
      <div style={{fontFamily:"sans-serif",maxWidth:520,margin:'auto'}}>
        <h1>List of People</h1>
        <form onSubmit={addPerson}>
          <input type="text" placeholder="Enter Name" value={form.name}
          onChange={e=> setForm({...form, name:e.target.value}) }/>

          <input type="text" placeholder="Enter age" value={form.age}
          onChange={e=> setForm({...form, age:e.target.value}) }/>

          <button>Add User</button>

        </form>

        {people.length===0?(
          <p>No people Found</p>
        ):(
          <ul>
            {people.map(p =>(
               <li key={p._id}>
                     <strong>{p.name}</strong> - age {p.age}
               </li>
            ))}

                  
          </ul>
        )}
                 

      </div>
  )




}

