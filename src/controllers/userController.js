const userModal=require('../models/userModel')
const bcrypt=require("bcrypt")
const jwt = require("jsonwebtoken");


// to register the user 
const signUp=async (req,res)=>{

    try{

        // const password =req.body.password;

        const salt = bcrypt.genSaltSync(10);
        const hashedPassword=bcrypt.hashSync(req.body.password,salt);
        req.body.password=hashedPassword

        const createdUser=(await userModal.create(req.body))
        console.log(createdUser)

        res.json({
            message:"user created successfully",
            data:createdUser
    });
    }catch(err){
        console.log(err)

        res.status(500).json({
            message:'somthing  wrong here',
            data:err
        })

    }
}

// to login user 

const loginUser=async (req,res)=>{

    const email=req.body.email;
    const password=req.body.password;

    const foundUserByEmail=await userModal.findOne({email: email})
        console.log(foundUserByEmail);
    try{

        if(foundUserByEmail!=null){
    
            const isMatch=bcrypt.compareSync( password ,foundUserByEmail.password)
    
            if(isMatch==true){

           // create JWT token
        const token = jwt.sign(
          {
            id: foundUserByEmail._id,
            email: foundUserByEmail.email,
          },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );

                res.status(200).json({
                    message:'login successfull !',
                     token: token,
                    data:foundUserByEmail
                })
                console.log(`token is ${token}`)
            }else{
                res.status(404).json({
                    message:"invalid datails" 
                })
            }
        }else{
            res.status(404).json({
                message:"User Not Found"
            })
        }
    }catch(err){
        console.log(err)
        res.status(500).json({
            message:'somthing  wrong here',
            data:err
        })

    }
};


module.exports={
    signUp,
    loginUser
}
