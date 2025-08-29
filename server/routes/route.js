const express = require("express");
const route = express.Router();
const controller = require("../controllers/controller");


route.post("/create", controller.create);
route.get("/getall",  controller.getall);
route.get("/getone/:id",  controller.getone);
route.patch("/update/:id",  controller.update);
route.delete("/delete_user/:id",  controller.delete_user);


module.exports=route;