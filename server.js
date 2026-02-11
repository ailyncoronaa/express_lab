const express = require('express');
const app = express() //Calling express as a function sets up server

app.set('view engine', 'ejs');
app.get('/',(req, res)=>{
    console.log('Here');
    res.render('index', {text:'world'});
});
app.get('/potato', (req, res)=>{
    res.send('<p>Here are your potatos</p>')
});
app.get('/status', (req,res)=>{
    res.download('server.js')
})
app.listen(3030); 