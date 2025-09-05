import express, { Request, Response, NextFunction } from 'express';

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(express.urlencoded);


app.use((error:Error,req:Request,res:Response,next:NextFunction)=>{
    res.status(500).json({success : false ,message: 'internal server'});
})

app.use((req,res) =>{
    console.log();
    const path = req.path;
    res.status(404).send(`this path ${path}is not found`);

})

app.listen(PORT, ()=>{
    console.log('app is running in port: ',PORT)
})