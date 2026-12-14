const express = require('express');
const noteModel = require("./models/note.model")

const app = express();

// middle ware
app.use(express.json());

// create  APIs

app.post("/notes", async (req,res)=>{
    const data = req.body // {title, description}
    await noteModel.create({
        title : data.title,
        description : data.description
    })

    res.status(201).json({
        message : "Note created"
    })
});

app.get("/notes", async(req,res)=>{
    // const notes = await noteModel.findOne({
    //     title: "test_title_4"
    // }) 
    
    const notes = await noteModel.find()
    
    // find humesha  ek array return krta hai
    // database ke andar notemode ki need padegi ager hume notes se related kuch bhi  kaam  krna hai to and 
    // find method yh ye kaam krta hai ki database me jitne notes bhi create hue hai usne yh lake rkh do
    // last me humne ye save kr diye notes array object ke andar


    /* 
    find = [{}, {}, {}] or [] 
    findOne => {} or null
    */

    res.status(200).json({
        message: "Notes fetched successfully",
        notes: notes
    })
});

app.delete("/notes/:id", async(req, res)=>{
    const id = req.params.id // current id params ke through id me jati hai
     
    await noteModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message : "note deleted successfully"
    })
});

app.patch("/notes/:id", async(req,res)=>{
    const id = req.params.id
    const description = req.body.description;

    await noteModel.findOneAndUpdate({ _id: id}, {description : description},{new: true});


    res.status(200).json({
        message : "Note updated successfully"  
    })
});

module.exports = app