const express=require('express')
const router=express.Router()
const {
    getReciepe,
    getidcontroller,
    addreceipe,
    editreceipe,
    deletereceipe

}=require('../controller/receipecontroller')



router.get('/',getReciepe) //to get all reciepes
router.get('/:id',getidcontroller)//to get speciefic reciepes
router.post('/',addreceipe) //to add receipe
router.put('/:id',editreceipe)//to edit receipe
router.delete('/:id',deletereceipe)


module.exports=router