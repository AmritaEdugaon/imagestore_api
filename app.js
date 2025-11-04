const express=require("express");
const db=require("./db");
const multer=require("multer");
const path = require("path");
const { error } = require("console");
const app=express();

app.use(express.json());
//express.static('uploads') → static folder banata hai jahan se images directly access ho sakti hain browser se.
app.use('/imageData',express.static('uploads'));

//Multer Storage Configuration
const storage=multer.diskStorage({
    destination:"./image",
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname));
    }
});

//Yeh storage configuration ke sath multer ko activate karta hai.
const uploads=multer({storage});

//single pic
app.post("/uploads-image",uploads.single('image'),(request,response)=>{
    if(!request.file)return response.status(400).json({"message":"No file uploaded"});
    const {name,image}=request.body;
    const fileName=request.file.filename;
    const imageData=[name,fileName];
    const insertPic="INSERT INTO imagedata(name,image) VALUES(?,?)";

    db.query(insertPic,imageData,(error,result)=>{

       if(error) return response.status(500).json({"error":error.message});
        response.status(201).json({
            "message":"image upload succesfully",
            filename:request.file.filename,
            path:'uploads/${request.file.filename}'
        });
    })
    
});

//multiple pic store
app.post("/uploads-images",uploads.array('images'),(request,response)=>{
    if(!request.files)return response.status(400).json({"message":"No file uploaded"});
    
    response.status(201).json({
        "message":"image upload succesfully",
        filename:request.files.filename,
        path:'uploads/${request.file.filename}'
    });
});

app.listen("6000",(error)=>{
    if(error) throw error;
    console.log("server is runing on https://localhost/:6000")
})