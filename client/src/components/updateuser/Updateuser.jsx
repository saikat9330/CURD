import React, { useEffect, useState  } from 'react'
import {Link, useParams, useNavigate} from 'react-router-dom'
import toast from 'react-hot-toast';
import "../adduser/Adduser"
import axios from 'axios';
function Updateuser() {
  const users={
    fname:"",
    lname: "",
    email: "",

  }


  const {id}=useParams();
  // const [errorMsg, setErrorMsg] = useState("");
  const navigate=useNavigate();
  const[user,setUsers]=useState(users);

  const inputchangeHandler=(e)=>{
    const{name,value}=e.target;
    setUsers({...user,[name]: value})
    console.log(user);
  }
   
  const submitForm=async(e)=>{
    e.preventDefault();
    await axios.patch(`http://localhost:8000/update/${id}`, user).then((response)=>{
      toast.success(response.data.msg,{position: "top-right"})
      navigate("/")
    }).catch((err)=>{
        console.log('Error');  
    })
  }
  useEffect(()=>{
    axios.get(`http://localhost:8000/getone/${id}`)
    .then((response)=>{
      setUsers(response.data.content);

    }).catch((error)=>{
      console.log(error)
    })
  },[id])


  
  return (
    <div className='adduserfrom'>
      <Link to={"/"}>Back</Link>
      <h1>Update User</h1>
      <form onSubmit={submitForm}>
        <div className="inputGroup">
            <label htmlFor="fname">First Name</label>
            <input type="text"  value={user.fname} onChange={inputchangeHandler}  id='fname' name='fname' autoComplete='off' placeholder='Enter First Name'/>
        </div>
        <div className="inputGroup">
            <label htmlFor="lfname">List Name</label>
            <input type="text" value={user.lname} onChange={inputchangeHandler} id='lname' name='fname' autoComplete='off' placeholder='Enter List Name'/>
        </div>
        <div className="inputGroup">
            <label htmlFor="email">Email</label>
            <input type="email" value={user.email} onChange={inputchangeHandler}  id='email' name='email' autoComplete='off' placeholder='Enter Email'/>
        </div>
        <div className="inputGroup">
            <button type="submit">Update User</button>
        </div>
      </form>
    </div>
  )
}

export default Updateuser
