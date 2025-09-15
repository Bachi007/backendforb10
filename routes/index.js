var express = require('express');
var router = express.Router();
var Products=require('../models/product');

router.get("/products",(req,res)=>{
  Products.find()
  .then((data)=>res.send(data))
  .catch((err)=>console.log(err))
})

router.post("/addproducts",(req,res)=>{
    var myproduct=new Products(req.body);
    myproduct.save()
    .then(()=>res.send({staus:"product addedd successfully"}))
    .catch(()=>res.send({status:"something went wrong"}))
})

router.delete("/products/:id",(req,res)=>{
  var pid=req.params.id;
  
    Products.findOne({_id:pid})
    .then((docs)=>{
      if(docs){
        Products.deleteOne({_id:pid})
        .then((res)=>res.send(res))
         .catch((err)=>res.send(err))
      }
    })
    .catch(()=>res.send({status:"not found went"}))
})

router.patch("/products/:id",(req,res)=>{
    var pid=req.params.id;
    console.log(req.body)
    Products.findOneAndUpdate({_id:pid},{pid,...req.body})
    .then(()=>res.send({staus:"product updated successfully"}))
    .catch((err)=>{console.log(err);res.send({status:"something went wrong"})})
})

router.put("/products/:id",(req,res)=>{
  var pid=req.params.id;
  Products.findOneAndReplace({_id:pid},req.body)
  .then(()=>res.send({staus:"product updated successfully"}))
  .catch((err)=>{console.log(err);res.send({status:"something went wrong"})})
})

router.post("/addMany",(req,res)=>{
    Products.insertMany(req.body)
     .then(()=>res.send({staus:"products addedd successfully"}))
    .catch(()=>res.send({status:"something went wrong"}))
})

router.get("/greaterthan",(req,res)=>{
      var price=req.query.price;
      console.log(price)
      Products.find({productPrice:{$gte:price}})
      .then((data)=>res.send(data))
      .catch(()=>res.send({status:"something went wrong"}))
})

router.get("/sort",(req,res)=>{
      var {orderby,order}=req.query;
      var sortObj={[orderby]:order=="asc" ? 1:-1}
      console.log(sortObj)
      Products.find({}).sort(sortObj)
       .then((data)=>res.send(data))
       .catch(()=>res.send({status:"something went wrong"}))
})

router.get("/paging",(req,res)=>{
  var {page,limit}=req.query;
  var skip=(page-1)*limit;
  Products.find({}).skip(skip).limit(limit)
  .then((data)=>res.send(data))
  .catch(()=>res.send({status:"something went wrong"}))  
})







module.exports = router;
