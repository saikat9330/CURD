const user = require("../model/usermodel");

///add user on database
const create= (req, res) => {
    const userdata = new user({
      fname: req.body.fname,
      lname: req.body.lname,
      email: req.body.email,
      password: req.body.password,
    });
    userdata
      .save()
      .then((result) =>
        res.json({
          msg: "user successfully created!",
          content: result,
        })
      )
      .catch((err) =>
        res.json({
          msg: "Couldn't create user :/",
          error: err,
        })
      );
  };
  ////get all user  data from the database
  const getall = (req, res) => {
    user.find()
      .sort({ name: 1 })
      .then((result) => {
        if (result.length > 0) {
          res.json({
            msg: "All users fetched successfully!",
            content: result,
          });
        } else {
          res.json({
            msg: "No users to show!",
            content: result,
          });
        }
      })
      .catch((err) =>
        res.json({
          msg: "Couldn't fetch users :/",
          error: err,
        })
      );
  };
 

///get detail form single  user by id
  const getone = (req, res) => {
    const userid = req.params.id;
    user.findById(userid)
    .then((result) => {
      if (result!= null) {
        res.json({
          msg: "userdata fetch sucessfully",
          content: result,
        })
      } else {
        res.json(
          {msg: "User not found"}
        )
      }


    }).catch((err) =>{
      res.json({
        msg:"couldn't find the user" ,
        error: err,
      })
    }


    );
    
  };
  //update user from database
  
  const update = (req, res) => {
    const userid = req.params.id;
    user.findByIdAndUpdate(userid, req.body, { new: true })
      .then((result) => {
        if (result != null) {
          res.json({
            msg: "user updated successfully!",
            content: result,
          });
        } else {
          res.json({
            msg: "This user does not exist!",
          });
        }
      })
      .catch((err) =>
        res.json({
          msg: "Couldn't update user :/",
          error: err,
        })
      );
  };


  /// delete a contact from database
  const delete_user=(req,res)=>{
    const userid= req.params.id;
    user.findByIdAndDelete(userid).then((result)=>{
      if (result!=null) {
        res.json({
          msg:"user deleted Successfully",
          
        })
      } else {
        res.json(
          {
            msg:"user not found!"
          }
        )
      }
    }).catch((error)=>
      res.json({
        msg:"couldn't delete the user" ,
        error:error
      })
    )
    
  }
  



  module.exports={
    create,
    getall,
    getone,
    update,
    delete_user,
  };


  