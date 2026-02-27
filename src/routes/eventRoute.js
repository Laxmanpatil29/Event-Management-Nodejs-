const routes=require("express").Router()

const eventController=require("../controllers/eventController")

routes.post("/postevent",eventController.postEvent)
routes.get("/getevent",eventController.getAllEvent)
routes.put("/putevent/:id",eventController.updateEvent)
routes.delete("/deleteevent/:id",eventController.deleteEvent)



module.exports=routes