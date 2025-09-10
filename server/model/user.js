import mongoose from "mongoose"
const userSchema = new mongoose.Schema({
  googleId : {type : String,required : true , unique : true},
  displayName : String,
  email : String, 
  createdAT : {type : Date,default : Date.now}
})

export const User = mongoose.model("User" , userSchema)