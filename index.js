const app = require("express")()
const http = require("http").createServer(app)


require("dotenv").config()
const todoRouter = require("./router/todo.routes")
const authRouter = require("./router/auth.routes")




const path= require("path")
const { Socket } = require("socket.io")
const io = require("socket.io")(http)

app.use(cors())
app.use(express.json())




app.use(todoRouter)
app.use(authRouter)

app.get("/",(req, res)=>{
    res.sendFile(path.join(__dirname,"index.html"))
})

io.on("connection",(Socket) =>{
    Socket.on("upload_photo",(data) =>{
        io.emit("new_photo_received",data)
    })
    Socket.on("delete_photo",(photoId) =>{
        io.emit("photo_deleted",photoId)
    })

    Socket.on("disconnect",()=>{
        console.log("chiqib ketdi");
        
    })
})



http.listen(3000, ()=>{
    console.log("server is running...");
})