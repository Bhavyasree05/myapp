import { useState } from "react";

export function Registrationform() {
    const [formdata,setFormData]=useState({name:"bhavya",email:"bhavya@gmail.com"})
    const fchange=(e)=>
    {
        e.preventDefault()
        setFormData({...formdata,[e.target.name]:e.target.value})
       

    }
    const submit=()=>
    {
        alert()
    }
  return (
    <div>
        <form onSubmit={submit}>
            <label>Name:</label>
            <input type="text" name="name" value={formdata.name} onChange={fchange}/><br/>
            <label>Email:</label>
            <input type="email" name="email" value={formdata.email} onChange={fchange}/>
            <input type="submit" value="Submit"/>
        </form>
        <table border={1}>
            <tr>
                <th>Name</th>
                <th>Email</th>
            </tr>
            <tr>
                <td>{formdata.name}</td>
                <td>{formdata.email}</td>
            </tr>
        </table>
    </div>
  );
}