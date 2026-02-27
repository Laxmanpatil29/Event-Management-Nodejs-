const eventModel=require('../models/eventModel')
const { post } = require('../routes/userRoute')


// post event 

const postEvent=async(req,res)=>{
    try{

        const addedEvent=await eventModel.create(req.body)
        res.status(200).json({
            message:"event added successfully",
            data:addedEvent
        })

    }catch(err){
        res.status(500).json({
            message:'internal server error',
            data:err
        })
    }
}

// get all event
const getAllEvent=async (req,res)=>{
    try{
        
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

         const skip = (page - 1) * limit;

        const foundevent=await eventModel.find().skip(skip).limit(limit);

         const totalEvents = await eventModel.countDocuments();

        res.status(200).json({
            message:"all event found successfuly ",
            page: page,
            limit: limit,
            totalEvents: totalEvents,
            totalPages: Math.ceil(totalEvents / limit),
            data:foundevent
        })

    }catch(err){
        res.status(500).json({
            message:'internal server error',
            data:err
        })
    }
}

// update the event ( put )

const updateEvent=async(req,res)=>{
    try{
        const updatedEvent=await eventModel.findByIdAndUpdate(req.params.id,req.body)
        res.status(200).json({
            message:"Event Update Successfully",
            data:updatedEvent
        })

    }catch(err){
        console.log("Somthing wrong in updatedevent try block")
        res.status(500).json({
            message:"Internal Server error",
            data:err
        })
    }
}

// delete the event ( delete )
const deleteEvent=async(req,res)=>{
    try{
        const deletedEvent=await eventModel.findOneAndDelete(req.params.id)
        res.status(200).json({
            message:"Event Deleted SDuccessfully",
            data:deleteEvent
        })

    }catch(err){
        console.log("Somthing wrong in deletedevent try block")
        res.status(500).json({
            message:"Internal Server error",
            data:err
        })
    }
}



module.exports={
    postEvent,
    getAllEvent,
    updateEvent,
    deleteEvent
}