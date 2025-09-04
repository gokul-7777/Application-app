// step:1 Load the packages
const express =require("express");
const mongoose =require("mongoose");
const cors = require("cors");

//step 2: create the express app
const app = express();

//tel the app:"if any request has JSON data ,understand"
app.use(express.json());

// tell the app:"Allow Other URL's to interact and share"
app.use(cors());

//step 3. connect to mongoDB
mongoose.connect("mongodb://127.0.0.1:27017/testdb")
//if connection works
.then(()=> console.log("MongoDB connected"))

//if connection fails
.catch(err=>console.log("MongoDB Error",err));

//step 4: Define Models
const Person= mongoose.model("Person", new mongoose.Schema({name:String, age:Number}), "people");

//Step 5: define CRU Routes GET/POST/PUT/DELETE

//READ -(GET request)
//When user goes to Server URL with GET method -> Fetch all People from MOngoDB,
//Sort name and send back as JSON to browser
app.get("/", async(_req, res)=>{
    try{
        const people = await Person.find().sort({name: 1})
        res.json(people);//Send the list json to browser
    }catch(e){
        res.status(500).json({error: e.message});
    }
});

app.post("/",async(req ,res)=>{
        try{
            const people = await Person.create(
                {
                    name:req.body.name,
                    age:Number(req.body.age)
                }
            );
            res.status(201).json(person);
        }catch(e){
            res.status(400).json({error: e.message});

        }
         });



//step 6: Start the server
//Tell Express to start the listening on port 4000
app.listen(4000,()=> console.log("Express API Server is running in 4000 port"))