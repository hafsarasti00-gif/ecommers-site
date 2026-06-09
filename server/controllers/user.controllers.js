import user from"../models/user.modles.js"
import { catchErr, error, succes, } from "../server/message.js"
import jwt from 'jsonwebtoken'
import bcrypt from'bcryptjs'
import   pvalidator from 'password-validator'
import evalidator from "email-validator"
import { warnig } from "../message.js"

//const Schema = new prevalidator 

///                  const Schema = pvalidator()


////c1 
///sign up

const  preSingnup = async (req,res)=>{
    try{
 const {first_name , last_name, email, password, conferm_password } =req.body
                     

 ////step one ALL FEILDS are requaird 




 if (first_name  || !last_name || !email || !password || !conferm_password){

    return warnig("all feilds are requaired ", res)
     

   
 }

/// pasword and confirm_pasword must be match  //

if(password!= conferm_password){

  return warnig(" password and confirm_password must be match ", res)


}


 console.log(first_name , last_name, email, password, conferm_password)


 const user = await User.findOne({first_name , last_name, email, password, conferm_password})

    } catch(err){

       catchErr (err,res)


    }
}





///c2 signup page to make account 

const Singnup = async (req,res)=>{
    try{
 const {} =req.body
    } catch(err){

       catchErr (err,res)


    }
}




///c3 login page 


const login = async (req,res)=>{
    try{
                const {} =req.body
    } catch(err){

       catchErr (err,res)


    }
}


////c4 
const forgotPassword= async (req,res)=>{
    try{
 const {} =req.body
    } catch(err){

       catchErr (err,res)


    }
}





////c4 
const resetPassword= async (req,res)=>{
    try{
 const {} =req.body
    } catch(err){

       catchErr (err,res)


    }
}





export{
    preSingnup,
    signup,
    login,
    forgotPassword,
    resetPassword,
}

















//first name 
///signup
// email
//password ////  account