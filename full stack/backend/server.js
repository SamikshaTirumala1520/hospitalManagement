const express=require('express');
const cors = require('cors'); 
const app=express();
app.use(cors());
app.use(express.json());
let tasks =[]
app.get('/tasks',(req,res)=>{
    res.json(tasks);
});
app.post('/tasks',(req,res)=>{
    
    const newTask={ id:Date.now(), text: req.body.text 

    };
 

tasks.push(newTask);
res.json(newTask);  

});

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});