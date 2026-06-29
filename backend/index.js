const express = require('express')
const { connectToMongoDB } = require('./connect')
const cors = require('cors')

const app = express();
const PORT = 8001
app.use(cors());
app.use(express.json());

const userRoute = require('./routes/user')

app.use("/Login", userRoute)

connectToMongoDB("mongodb://localhost:27017/Netflix-DB")
.then(()=> console.log("MongoDB Connected Successfully!!"))

app.listen(PORT, ()=> console.log(`Server Started at PORT: ${PORT}`))