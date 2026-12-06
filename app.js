//load express module
const express=require ('express');

require('dotenv').config();
//create an express app
const app=express();

const PORT = process.env.PORT || 3008;
//creating server port

//define a route for the root URL
app.get('/about', (reg, res)=>{
    res.sendFile(path.join(__dirname, 'pages', 'about.html'));
});
app.get('/home', (reg, res)=>{
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/home', (reg, res)=>{
    res.send("This is your home page");
});

app.listen(PORT, ()=>{
    console.log(`server has started successfully, and running on port ${PORT}`);
});