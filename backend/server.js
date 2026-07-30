const app = require('./app/app')
const connectDB= require('./db/db')

connectDB()
app.listen(3000,()=>{
      console.log('servenr os on 3000')
})