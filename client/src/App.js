
import './App.css';
import {RouterProvider, createBrowserRouter, } from "react-router-dom";
// import User  from './components/getuser/User';
import User from "./components/getuser/User";
import Adduser from './components/adduser/Adduser';
import Updateuser from './components/updateuser/Updateuser';
function App() {
 const routes= createBrowserRouter([
  
  {
    path:"/",
    element:<User/>,
  },
  {
    path:"/add",
    element:<Adduser/>,
  },
  {
    path:"/edit/:id",
    element:<Updateuser/>,
  },
 ])
  return (
    <div className="App">
      <RouterProvider router={routes} ></RouterProvider>
    </div>
  );
}

export default App;
