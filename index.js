import 'dotenv/config'

import express from 'express'

import {authenticationMiddleware} from './middleware/auth.middlerware.js'
import userRouter from './routes/user.routes.js'
import urlRouter from './routes/url.routes.js'
const app = express()
const PORT = process.env.PORT ??  8000

app.use(express.json())
app.use(authenticationMiddleware)



app.use('/user', userRouter)
app.use(urlRouter);
app.get('/',(req,res)=>{
    return res.json({ status: 'server is up and running'})
})
app.listen(PORT, ()=>{
    console.log(`sever is running on port no ${PORT}`);
    
})