const mongoose = require('mongoose')
const schema = new mongoose.Schema({
    image:String,
    caption:String
})
const model = mongoose.model('model',schema)


module.exports = model