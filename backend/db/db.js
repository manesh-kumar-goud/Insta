const mongoose = require('mongoose')
async function connectDB(){
    try{
       await  mongoose.connect('')
        console.log(' db connection succesful')
    }
    catch(err){
        console.log(err)
    }
}

module.exports = connectDB
