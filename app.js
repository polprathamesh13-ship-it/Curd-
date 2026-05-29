const express = require("express")
const mongoose = require("mongoose")
require('dns').setServers(['8.8.8.8', '1.1.1.1']);//imp
const Book = require("./model/book")

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("Hello World")
})

//curd opperation
//read oppertaion
app.get("/api/books", async (req, res) => {
    try {
        const data = await Book.find()
        res.json({ errors: false, data: data })
    } catch (error) {
        res.status(500).json({ errors: true, message: error.message })
    }
})

//create opperation
app.post("/api/books", async (req, res) => {
    try {
        const data = await Book.create(req.body)
        res.json({ errors: false, data: data })
    } catch (error) {
        res.status(500).json({ errors: true, message: error.message })
    }
})



//6a0af1e51d1e2140e80c04dc
//update opperation
app.put("/api/books/:id", async (req, res) => {
    try {
        const data = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true })
        res.json({ errors: false, data: data })
    } catch (error) {
        res.status(500).json({ errors: true, message: error.message })
    }
})

//delete opperation
app.delete("/api/books/:id", async (req, res) => {
    try {
        const data = await Book.findByIdAndDelete(req.params.id)
        res.json({ errors: false, data: data })
    } catch (error) {
        res.status(500).json({ errors: true, message: error.message })
    }
})

app.listen(5000)

async function db() {
    try {
        const res = await mongoose.connect("mongodb+srv://ritesh:ritesh@cluster0.dezgpj9.mongodb.net/test")
        console.log(res.STATES.connected);
    } catch (error) {
        console.log(error.message);
    }
}
db()   

app.get("/api/books/:id",async (req,res) => {
    try {
        const data = await Book.find()
        res.json({errors:false,data:data})
    } catch (error) {
        res.status(500).json({})
    }
})
