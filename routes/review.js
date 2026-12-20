const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync =require("../utils/wrapAsync")
const ExpressError= require("../utils/ExpressError.js")
const {listingSchema,reviewSchema}=require("../schema.js")
const Review=require("../Models/review.js");
const Listing =require("../Models/listing.js");
const {validateReview, isLoggedin,isReviewAuthor}=require("../middleware.js")
const reviewController=require("../controller/review.js");







// Reviews
// Post route

router.post("/",isLoggedin, validateReview,wrapAsync(reviewController.createReview))

// Delete Review route
router.delete("/:reviewId",isLoggedin,isReviewAuthor,wrapAsync(reviewController.destroyReview))

module.exports=router;