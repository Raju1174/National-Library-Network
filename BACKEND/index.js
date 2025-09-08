const express = require("express");
const connectDB = require("./database");

const app = express()
const port = 5000;

//connect to database
connectDB();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Backend With DB Setup!");
});

app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
});