
const express = require('express');

const app = express();

app.get('/',function(req,res){
    res.sendFile("/index.html")
})

app.get("/sum/:a/:b",function(req,res){
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    const sum = a*b;
    
    res.json({
        ans:sum
    })
})
    app.get("/mutliply/a/b",function(req,res){

        const a = parseInt(req.query.a);
        const b = parseInt(req.query.b);
        
        const mutliply = a*b;

    res.json({
        ans: mutliply
    })
 })


app.get("/substract",function(req,res){

})
app.get("/divide",function(req,res){

})
app.get("/delete",function(req,res){
})
    


app.listen(3002)
// 127.0.0.1. local server 