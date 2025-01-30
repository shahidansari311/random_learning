const express = require('express')
const app = express()
const port = 3000


app.use(express.static("public"))

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/About', (req, res) => {
  res.send('About Us')
})

app.get('/blog/:slug', (req, res) => {
  res.send(`Hello ${req.params.slug}`)
})
app.get('/Home', (req, res) => {
  res.send('This is homepage !')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})