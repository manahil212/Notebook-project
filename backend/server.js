import express from "express"
import cors from "cors"

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

let notes =[
    {id :1, title: "pehla note", description: "yeh backendsai arah ahai"}
]
// routes
app.get("/api/notes", (req, res) => {
    res.json(notes)
})

app.post("/api/notes" , (req , res) => {
    const newNote ={
        id :Date.now(),
        title:req.body.title,
        description:req.body.description
    }
    notes.push(newNote);
    res.status(201).json(newNote)
})
// server listen

app.listen(PORT, () => {
    console.log(`server chal raha hai ${PORT}`)
})

app.delete("/api/notes/:id" , (req, res) => {
     const id = parseInt(req.params.id)

     notes = notes.filter((note) => note.id !== id)

     res.json({message:"Note delete ho gaya"})
})


