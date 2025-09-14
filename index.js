const express = require('express')
const app = express()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const port = process.env.PORT || 3000
require('dotenv').config()


const cors = require('cors');
app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.fuumxd9.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});






async function run() {
  try {
     await client.connect(); 


    const coffeesCollection = client.db("coffeeDB").collection("coffees");
    const usersCollection = client.db("coffeeDB").collection("users");

      app.post('/users', async(req, res) =>{
        const newUser= req.body;
        const result = await usersCollection.insertOne(newUser);
        res.send(result);
     })

     app.get('/users', async(req, res) =>{
        const newUser = usersCollection.find();
        const result = await newUser.toArray();
        res.send(result); 
     })


     app.delete('/users/:id', async(req, res) =>{
        const id = req.params.id;
        const newUser = { _id: new ObjectId(id) };
        const result = await usersCollection.deleteOne(newUser);
        res.send(result);
     })









    app.get('/coffees', async(req, res) =>{
        const newCoffee = coffeesCollection.find();
        const result = await newCoffee.toArray();
        res.send(result); 
     })


    app.get('/coffees/:id', async(req, res) =>{
      const id = req.params.id;
      const newCoffee = { _id: new ObjectId(id) };
      const result = await coffeesCollection.findOne(newCoffee);
      res.send(result);

     })



     app.post('/coffees', async(req, res) =>{
        const newCoffee= req.body;
        const result = await coffeesCollection.insertOne(newCoffee);
        res.send(result);
     })



     app.put('/coffees/:id', async (req, res) => {
        const id = req.params.id;
         const filter = { _id: new ObjectId(id) };
        const coffee = req.body;
        const options = { upsert: true };

        const update = { 
            $set: coffee
                
        };
        
        const result = await coffeesCollection.updateOne(filter, update, options);
        res.send(result);
    });




    app.delete('/coffees/:id', async(req, res) =>{
        const id = req.params.id;
        const newCoffee = { _id: new ObjectId(id) };
        const result = await coffeesCollection.deleteOne(newCoffee);
        res.send(result);
     })



    














    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    //await client.close();
  }
}
run().catch(console.dir);



app.get('/', (req, res) => {
  res.send('Coffee API Running')
})

app.listen(port, () => {
  console.log(`Coffee API listening on port ${port}`)
})
