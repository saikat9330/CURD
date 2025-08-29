import React, { useEffect, useState, } from 'react'
import { Link ,} from "react-router-dom";
import axios from 'axios'
import toast from 'react-hot-toast'

import "./user.css"

const User = () => {
  const [users, setUsers] = useState([]);
  const deleteUser=async(userId)=>{
    await axios.delete(`http://localhost:8000/delete_user/${userId}`)
    .then((response)=>{
      // const u= users._id;
      setUsers((users)=> users.content&&
      
      users.content.filter((user)=> user._id !==userId)
    )
      toast.success(response.data.msg,{position: "top-right"})
      
      console.log(response);
    }).catch((error)=>console.log("Error  in deleting user"));
    
    
  }

  useEffect(() => {
    const fetchdata = async () => {
      const response = await axios.get("http://localhost:8000/getall")
      console.log(response);
      setUsers(response.data)
    }
    fetchdata();

  },
    [deleteUser])
  return (
    <div className='usertable'>
      <Link to={"/add"} className='addbutton'>Add User</Link>
      <table border={1} cellPadding={10} cellSpacing={0} >
        <thead>
          <tr>
            <th>Sl.No.</th>
            <th>User Name</th>
            <th>User Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.content  &&
           users.content.map((user,index)=>{
            return(
              <tr key={user._id}>
                  <td>{index+1}</td>
                  <td>{user.fname} {user.lname}</td>
                  <td>{user.email}</td>
                  <td className='actionbtn'>
                    <button onClick={()=>deleteUser(user._id)}><i class="fa-solid fa-trash"></i></button>
                    <Link to={`/edit/`+user._id}><i className="fa-solid fa-pen-to-square"></i></Link>
                  </td>
                </tr>
            )
           })
          }
        </tbody>
      </table>
    </div>
  )
}

export default User

