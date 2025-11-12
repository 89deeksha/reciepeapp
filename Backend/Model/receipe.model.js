const mongoose=require('mongoose')

const schema=mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    ingredients:{
        type:String,
        required:true,
    },
    instruction:{
        type:String,
        required:true,
    },
    time:{
        type:String,
        required:true,
    },
    coverImage:{
        type:String,
        required:true,
    }
},{timStamps:true})
module.exports=mongoose.model('reciepecollection',schema)