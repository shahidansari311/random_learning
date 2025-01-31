const express = require('express')
const app = express()
const port = 3000
const fs=require("fs")
const blog=require("./routes/blog")

// app.use(express.static("public"))

app.use("/blog",blog)

// MIDDLEWARE
app.use((req, res, next)=> {
  fs.appendFileSync("logs.txt",`${Date.now()} is a ${req.method} \n`)
  console.log(`${Date.now()} is a ${req.method}`)
  next()
})

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/index', (req, res) => {
  res.sendFile("templates/index.html",{root:__dirname})
})
app.get('/api', (req, res) => {
  res.json({a:1,b:2,c:3})
})


app.post('/', (req, res) => {
  res.send('Hello World Post! ')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
