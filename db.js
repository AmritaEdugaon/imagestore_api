const mysql=require("mysql2");

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    database:"imgstorage",
    password:""
});

db.connect((error)=>{
    if(error){
        return console.log("database connecation error"+error);
    }
    console.log("DataBase connecation successfully");
})

module.exports=db;