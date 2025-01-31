const express = require('express')
const app = express()
const port = 3000

app.set("view engine","ejs");

app.get('/', (req, res) => {
    let sitename="Abcdd"
    let searchtext="search now"
    let arr=[1,5,55,8,6]
    res.render("index", {sitename:sitename,searchtext:searchtext,arr})
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})