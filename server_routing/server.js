const fs=require('fs');
const http=require('http');

const server=http.createServer((req,resp)=>{
    let path="./server_routing/";
    switch(req.url){
        case '/':
            path+='home.html';
            console.log(path)
            break;
        case '/about.html':
            path+='about.html';
            console.log(path);
            break;
        case '/contact.html':
            path+='contact.html';
            console.log(path);
            break;
        case '/register.html':
            path+='register.html';
            console.log(path);
            break;
        default:
            path+="/error.html";
            console.log(path);
            break;
    }
    fs.readFile(path,(err,data)=>{
        if(err){
            console.log(err);
        }else{
            resp.end(data);
        }
        })

});


server.listen(3000, ()=>{
    console.log('runnnig...')
})
