var express = require('express');
var router = express.Router();
var bcrypt=require('bcryptjs')
var User=require('../models/user')
var nodemailer=require('nodemailer')
var jwt=require('jsonwebtoken')

router.get("/allusers",(req,res)=>{

  User.find({})
  .then((data)=>res.send(data))
  .catch((err)=>res.send(err));

})

router.post("/registration",(req,res)=>{
  var newUser=new User(); 
  User.findOne({username:req.body.username})
  .then(async (data)=>{
    if(data){
      res.send({status:"user already existed"})
    }
    else{
      newUser.username=req.body.username;
      newUser.password=await bcrypt.hash(req.body.password,10)
      newUser.email=req.body.email;
      newUser.phone=req.body.phone;
      newUser.role=req.body.role
      
        var transporter=nodemailer.createTransport({
          service:'gmail',
          auth:{
            user:"chitturi.bhaskarasai@gmail.com",
            pass:"uurk kohh wpuj yguw"
          }
        })

        var mailOptions={
          from:"chitturi.bhaskarasai@gmail.com",
          to:`${req.body.email}`,
          subject:"registration successful with DRF",
          text:`Hey ${req.body.username} your registration is successful \n and your password is ${req.body.password}`
        }

        transporter.sendMail(mailOptions,function(err,info){
          if(err){
            console.log(err)
          }
          else{
            console.log("email sent "+info)
          }
        })
      newUser.save()
  .then((data)=>res.send({status:"user registration successful"}))
  .catch((err)=>res.send({status:"something went wrong"}))

    }
  })


  

})

router.get("/getuser/:id",(req,res)=>{
    User.findById(req.params.id)
    .then((data)=>res.send(data))
    .catch((err)=>res.send(err))
})

router.post("/login",(req,res)=>{
  User.findOne({username:req.body.username})
  .then(async (data)=>{
    if(data)
    {
        if(await bcrypt.compare(req.body.password,data.password)){
          const token=jwt.sign({userId:data._id},process.env.secret,{expiresIn:'1h'})
          if(data.role=="user")
          res.send({status:"login success",role:"user",id:data._id,token:token})
          else
          res.send({status:"login success",role:"admin",id:data._id,token:token})
        }
        else{
          res.send({status:"username or password incorrect"})
        }
    }
    else{
      res.send({status:"user not found"})
    }
  })



})





module.exports = router;
