const imagekit = require('@imagekit/nodejs')
const ImageKit = imagekit({
    privateKey:''
})
async function Uploads(b){
    const result = await ImageKit.files.upload({
        file:b.buffer.toString('base64'),
        fileName:b.originalname
    })
    return result
}

module.exports = Uploads
