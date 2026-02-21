
import morgan from 'morgan';
import express from 'express';
const app = express();

//setting up Middlewares 

// for body parsing 
app.use(express.json());

//for watching endpoint hit 
app.use(morgan('dev'));



export default app;