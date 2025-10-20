const express = require('express');
const path = require('path')

const app = express();

app.use(express.json());

app.get('/', function(req,res){
    res.send('My week 2 API!');
})

app.post('/user', function(req,res){
    const {name, email} = req.body;
    if (!name || !email) return res.status(400).json({error: "Missing fields"})
    res.json({user:req.body.name});
})

app.get('/user/:id', function(req, res){
    const id = req.params.id;
    res.send("User " + id + " profile");

})

app.listen(3000);