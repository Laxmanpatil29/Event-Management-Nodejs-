const mongoose=require("mongoose")

const Schema=mongoose.Schema;

const eventSchema= new Schema({

    event_name:{
        type:String
    },
    date:{
        type:String
    },
    capacity:{
         type:String
    }
},{
    timestamps:true
})

module.exports=mongoose.model("event",eventSchema)