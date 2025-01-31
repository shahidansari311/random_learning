const express = require('express')
const app = express()
const port = 3000

// app.use(express.static("public"))

// MIDDLEWARE
app.use((req, res, next)=> {
  console.log('LOGGED')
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
