//here we create functions
const receipe=require('../Model/receipe.model')
const getReciepe=async(req,res)=>{
    const gettingrec=await receipe.find()
  return res.json(gettingrec)
    
}
const addreceipe=async(req,res)=>{
const {title, ingredients, instruction, time, coverImage}=req.body
if(!title || !ingredients || !instruction || !time || !coverImage){
    res.json({message:"all fields are required"})
}
const newreceipe= await receipe.create({
    title, ingredients, instruction, time, coverImage
})
console.log(newreceipe)
return res.json(newreceipe)


    
    
}
const getidcontroller=(req,res)=>{
    res.send("hello from get");
    
}
const editreceipe=(req,res)=>{
    res.send("hello from get");
    
}
 const deletereceipe=(req,res)=>{
    res.send("hello from get");
    
}


module.exports={
    getReciepe,
    getidcontroller,
    addreceipe,
    editreceipe,
    deletereceipe
}