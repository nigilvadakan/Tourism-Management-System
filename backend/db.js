// npm i mongoose
// import mongoose
var mongoose = require("mongoose")
//db connection
// mongoose.connect("url").then(()=>{}).catch((err)=>{})   ->syntax
mongoose
.connect
    ("mongodb+srv://carwash:carwash@cluster0.ryzv2v4.mongodb.net/tourism?retryWrites=true&w=majority&appName=Cluster0")
    .then(()=>{
        console.log("Db connected")
    }).catch((err)=>{
        console.log(err)
    }) 