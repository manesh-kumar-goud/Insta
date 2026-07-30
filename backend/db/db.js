const mongoose = require('mongoose')
async function connectDB(){
    try{
       await  mongoose.connect('mongodb+srv://db123:db123@firstcluster.6yvoiuf.mongodb.net/abhinav')
        console.log(' db connection succesful')
    }
    catch(err){
        console.log(err)
    }
}

module.exports = connectDB