//http module
const http = require('http')
    const server = http.createServer((request,response)=>{
        if(request.url ==='/'){
        response.end("wel to hme pge")
    
        }
        else if(request.url==='/about'){
            response.write("wel to about pge")
            response.end()
        }
        else{
    response.writeHead(200,{'content-type':'text/plain'})
    response.write('<h1>no such page </h1>')
    response.end()}
})
server.listen(2000,()=>{
    console.log("server is running at port 2000")
})
