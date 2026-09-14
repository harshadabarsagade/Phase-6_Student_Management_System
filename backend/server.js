import express from 'express';
import cors from 'cors'
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Feedback from './models/Feedback.js';
dotenv.config();

const PORT = process.env.PORT;

const app = express();
app.use(express.json());
app.use(cors());

app.post("/feedback", async(req,res) =>{
   try{
    const feedback = new Feedback(req.body);
    await feedback.save();
    res.status(201).json(feedback)
   }

   catch(error){
    res.status(500).json({
        message: error.message
    });

   }

});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDb connected successfully");

        app.listen(PORT, () => {
            console.log(`server is running on port ${PORT}`)
        })
    })

    .catch((error) => {
        console.log("MongoDB connection Failed:", error);

    });


    app.get("/feedback", async(req,res) =>{
        try{
            const feedbacks = await Feedback.find();
            res.json(feedbacks);
        }

        catch(error){
            res.status(500).json({
                message: error.message
            });
        }
    })


app.get("/", (req, res) => {
    res.send("student Feedback Manager API is running")
});
