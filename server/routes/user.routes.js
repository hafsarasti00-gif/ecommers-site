import express from "express"
const users= express.Router()

import *as auth from "../controllers/user.controllers.js"

users.post('/preSingnup',auth.preSingnup)
users.post('/Singnup',auth.signup)
users.post('/login',auth.login)
users.post('/forgot- password',auth.forgotPassword)
users.put('/reset- password',auth.resetPassword)


export default users;
