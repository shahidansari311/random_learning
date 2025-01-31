const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    let sitename="Abcdd"
    let searchtext="search now"
    res.sendFile("template/index.html", { root: __dirname })
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})