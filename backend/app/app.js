const express = require('express')
const app=express()
 const multer = require('multer')
const Uploads = require('../service/service')
const cors = require('cors')
const model = require('../model/model')


app.use(express.json())
app.use(cors())
const upload = multer({
    storage:multer.memoryStorage()
})
app.get('/feed',async (req,res)=>{
      res.send(await model.find())
})
app.post('/',upload.single('image'), async (req,res)=>{
    console.log(req.body)
    console.log(req.file)
    
   const result1= (await Uploads(req.file))
 await model.create({
    image:result1.url,
    caption:req.body.caption
   })
  console.log(result1)
    
    res.status(200).json({
        message:"successss"
    })
})
module.exports = app
