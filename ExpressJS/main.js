const express = require('express')
const app = express()
const port = 3000

app.use(express.static("public"))

app.get('/', (req, res) => {
  res.send('Hello World!')
  console.log("Hii its a get request")
})
app.get('/index', (req, res) => {
  console.log("Hii its index")
  res.sendFile("templates/index.html",{root:__dirname})
})
app.get('/api', (req, res) => {
  res.json({a:1,b:2,c:3})
})


app.post('/', (req, res) => {
  res.send('Hello World Post! ')
  console.log("Hii its a get request")
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
