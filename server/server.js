const express = require('express');
const app = express();
const path = require('path');

app.use(express.urlencoded({ extended: true }));

app.get('/', (req,res) =>{
    res.send("<h1>Welcome to WabiSkills 9th Round!</h1>");
    
});

app.get('/register', (req,res)=>{
    res.sendFile(path.join(__dirname,'./server.html'));
});

app.post('/register', (req,res)=>{
    
    const {name,email,course}=req.body;
 res.send(`registration successful! your name is ${name} your email is ${email} and your course is ${course}`); 
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});