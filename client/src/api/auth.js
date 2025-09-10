import axiosInstance from "./axiosInstance"

export const getUser = async ()=>{
  try {
    const response = await axiosInstance.get('/auth/current_user')
    return response.data
  }catch(err){
    console.log("Get user error : ",err)
  }
}

export const loginWithGoogle = async () =>{
  try{
     window.location.href = 'http://localhost:5000/auth/google';
  }catch(err){
    console.log("Login Error : ",err)
  }
}

export const logout = async ()=>{
  try{
    const response = await axiosInstance.get('/auth/logout')
    return response.data
  }catch(err){
    console.log("Log out error : ",err)
  }
}