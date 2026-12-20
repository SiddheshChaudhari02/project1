const express=require("express");
const router=express.Router({mergeParams:true});
const User=require("../Models/user.js")
const wrapAsync =require("../utils/wrapAsync")
const passport=require("passport");
const { saveRedirectUrl } = require("../middleware.js");
const userController=require("../controller/user.js")

router
.route("/signup")
.get(userController.renderSignupForm)
.post(wrapAsync(userController.signUp))

router
.route("/login")
.get(userController.renderLoginForm)
.post(saveRedirectUrl, passport.authenticate("local", { failureRedirect: '/login',failureFlash:true }),
userController.Login)

router.get("/logout",userController.Logout)

module.exports=router;