const express = require('express');
//create an express application server
const app = express();
const PORT = 3000; //define a Port number

function displayName(name){
    return `Hello ${name}`;
}

//route to display name
app.get("/",(req,res)=>{
    res.send(displayName("Maha"));
});

//route to different page

app.get("/about",(req,res)=>{
  res.send("This is about page");
});

//create another function
function displayAge(age){
    return `Your age is ${age}`
}

app.get("/age",(req,res)=>{
    res.send(displayAge(21));
});

//start the server
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});