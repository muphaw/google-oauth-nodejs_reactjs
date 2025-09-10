import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors"
import session from 'express-session';
import authRoutes from './routes/auth.js'
import passport from 'passport';    

dotenv.config()
const app = express()
mongoose.connect(process.env.DB_URL)

//MIDDLEWARE
//reactjs(client) ka different port so ll client and server connection shi ag 
app.use(cors({
  origin : process.env.CLIENT_URL,
  credentials : true
}))

app.use(session({
  secret : process.env.SESSION_SECRET,
  resave : false,
  saveUninitialized : false
}))

app.use(passport.initialize())
app.use(passport.session())

app.use('/auth',authRoutes)

app.get('/',(req,res)=>{
  res.send('Google oAuth')
})
app.listen(process.env.PORT,()=>{
  console.log("Server is running at 5000")
})

