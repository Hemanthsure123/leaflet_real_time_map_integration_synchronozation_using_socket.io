const express=require('express');
const app=express();
const socketIo=require('socket.io');
const http=require('http');
const path = require('path');

const server=http.createServer(app);

const io=socketIo(server);


app.set('view engine','ejs');

app.use(express.static(path.join(__dirname,'public')));

io.on("connection", function(socket){
    socket.on('send-location',function(data){
        io.emit('receive-location',{id:socket.id, ...data});
    });
    console.log('a user connected');  

    socket.on('disconnect', function(){
        io.emit('user-disconnected', socket.id);
        console.log('user disconnected');
    });
});


app.get('/',(req,res)=>{
    res.render('index');
});

server.listen(3000);