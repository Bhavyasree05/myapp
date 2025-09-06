import { useState } from "react";

export function Form() {
    const [name,setName]=useState("Bhavya");
    const fchange=(e)=>
    {
        setName(e.target.value);
    }
    const submit=()=>
    {
        alert(name)
    }
  return (
    <div>
        <form onSubmit={submit}>
            <label>Name:</label>
            {name}
            <input type='text' value={name} onChange={fchange}/>
            <input type='submit' value='Submit'/>
        </form>
    </div>
  );
}