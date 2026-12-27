require('dotenv').config()
const express = require('express');
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/twitter', (req,res) => {
    res.send('shakibdotcom')
})
app.get('/login', (req,res) => {
    res.send("<h1> pleaselogin at shakibdotcom </h1>")
})
app.get('/youtube',(req,res) => {
    res.send ("<h2>shakib aur code </h2>")
})
app.listen(process.env.PORT || port, () => {
  console.log(`Example app listening on port ${process.env.PORT || port}`)
})