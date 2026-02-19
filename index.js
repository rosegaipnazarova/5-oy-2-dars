const app = require("express")()
const http = require("http").createServer(app)
const path= require("path")
const io = require("socket.io")(http)


app.get("/",(req, res)=>{
    res.sendFile(path.join(__dirname,"index.html"))
})

http.listen(3000, ()=>{
    console.log("server is running...");
})