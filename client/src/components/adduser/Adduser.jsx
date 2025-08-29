import React,{useState} from 'react'
import {Link,useNavigate} from "react-router-dom";
import  axios  from "axios";
import toast from "react-hot-toast";

import "./adduser.css"
function Adduser() {
  const users={
    fname: "",
    lname: "" ,
    email:"",
    password: ""
    
  }
  const [user,setUser] = useState(users)
  const navigate=useNavigate();
  const inputHandler =(e)=>{
      const{name,value}= e.target;
      setUser({...user,[name]: value});
      // console.log(user);
  }

  const  submitHandler=async(e)=> {
    e.preventDefault();
    await axios.post("http://localhost:8000/create", user).then((response)=>{
      toast.success(response.data.msg,{position: "top-right"})
      navigate("/")
    }).catch((err)=>{
        console.log('Error');
    })
  
  }
  return (
    <div className='adduserfrom'>
      <Link to={"/"}>Back</Link>
      <h1>Add New User</h1>
      <form onSubmit={submitHandler}>
        <div className="inputGroup">
            <label htmlFor="fname">First Name</label>
            <input type="text" onChange={inputHandler} id='fname' name='fname' autoComplete='off' placeholder='Enter First Name'/>
        </div>
        <div className="inputGroup">
            <label htmlFor="lname">Last Name</label>
            <input type="text" onChange={inputHandler} id='lname' name='lname' autoComplete='off' placeholder='Enter Last Name'/>
        </div>
        <div className="inputGroup">
            <label htmlFor="email">Email</label>
            <input type="email" onChange={inputHandler} id='email' name='email' autoComplete='off' placeholder='Enter Email'/>
        </div>
        <div className="inputGroup">
            <label htmlFor="password">Password</label>
            <input type="password" onChange={inputHandler} id='password' name='password' autoComplete='off' placeholder='Enter Password'/>
        </div>
        <div className="inputGroup">
            <button type="submit">Add User</button>
        </div>
      </form>
    </div>
  )
}

export default Adduser
