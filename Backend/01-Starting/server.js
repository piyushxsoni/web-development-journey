const express= require('express');

const app = express(); // create server

// program Ser{ver
app.get("/", (req, res) => {
    res.send('Hellow World');
})

app.get("/about",(req, res) => {
    res.send('about page');
})

app.listen(3000) // start server
