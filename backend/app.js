const express=require("express")
const app=express();
const http=require("http");

//create socket server 
const {Server}=require("socket.io");
const { CLIENT_RENEG_LIMIT } = require("tls");

//create http server
const server=http.createServer(app);

//append http server to socket server
const io=new Server(server,{
    cors:{
        origin:"*"
    },

});

//create room
const room="room1";

//io.on =>listen to the new client connection on server side
//once the connection establish we liten to the event from that client =>socket.on
 
//handle or establish the  connection
io.on("connection",(socket)=>{
    console.log("a user connected",socket.id);

    //listen to the client
    socket.on('joinroom',async (username)=>{ //joinroom is a event like in http we have /sign like endpoints in web socket server endpoint are event names
        console.log(`user joined ${username}`);
        await socket.join(room)

        //send to all members in the room that a new member has joined including the new member
       // io.to(room).emit("roomNotice",username)

       //send to all members in the room that a new member has joined excluding the new member

        socket.to(room).emit("roomNotice",username)
        


    })

    socket.on('chatmessage',(msg)=>{
        console.log("message: ",msg);
        socket.to(room).emit('chatmessage',msg);
    })

    socket.on('typing',(username)=>{
        socket.to(room).emit('typing',username);
    })

    socket.on('stoptyping',(username)=>{
        socket.to(room).emit('stoptyping',username);
    })
})

server.listen(4600);