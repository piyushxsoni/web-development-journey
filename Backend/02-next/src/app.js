    // Create Server
    const express = require('express');

    const app = express();
    app.use(express.json()) // Middleware that use to make readable data to express. 

    const notes = []
    /* title description */

    app.post('/notes',(req, res) =>{
        //   console.log(req.body);
        notes.push(req.body) 
        
        res.status(201).json({
            success: true,
            message : "note created successfully"
        });  
    });

    /* Get / notes */


    app.get('/notes', (req, res) => {
        res.status(200).json({
            message: "notes fetched successfully",
            notes : notes
        });
    });

    app.delete('/notes/:index', (req,res)=>{
        const index = req.params.index

        delete notes[index]
        console.log("error",this.delete);
        res.status(200).json({
            message : "index successfully delete"  
        });
    });

    app.patch('/notes/:index', (req,res)=>{
        const index = Number(req.params.index);
        const description = req.body.description;

        notes[index].description = description

        res.status(200).json({
            message : 'note updated successfully'
        })

    });

    module.exports = app