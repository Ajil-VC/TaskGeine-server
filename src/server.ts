import { config } from './infrastructure/config/config';
import express from 'express';
import connectDb from './infrastructure/config/connectDB';

const app = express();
connectDb();

app.get('/',(req,res)=>{
    res.send('Hello World');
});

app.listen(config.port,()=>{
    console.log(`Server is running on port ${config.port} http://localhost:${config.port}` );
})