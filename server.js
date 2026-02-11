const express = require('express');
const app = express() //Calling express as a function sets up server


app.get('/',(req, res)=>{
    console.log('Here');
    res.send('Hi')
});


app.listen(3030); 