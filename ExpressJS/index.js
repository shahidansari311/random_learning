const express = require('express')
const app = express()
const port = 3000

app.set("view engine","ejs");

app.get('/', (req, res) => {
    let sitename="Abcdd"
    let searchtext="search now"
    res.render("index", {sitename:sitename,searchtext:searchtext})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})