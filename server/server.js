import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import { requireAuth } from '@clerk/express'
import aiRouter from './routes/aiRoutes.js';
import userRouter from './routes/userRoutes.js';

const app = express()

app.use(cors())
app.use(express.json())
// app.use(clerkMiddleware())

app.get('/',(req,res)=>res.send('server is live!'))

app.use('/api/ai', aiRouter)
app.use('/api/user', userRouter)

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>{
    console.log('sever is running on port', PORT);

    
});