import  express  from "express";

const app = express();


app.get("/ping", (req,res) => {
    
    res.send("Hii ping pong");
})

app.listen(3001);