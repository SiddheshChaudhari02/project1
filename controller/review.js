const Listing=require("../Models/listing.js");

const Review =require("../Models/review.js");

module.exports.createReview=async(req,res)=>{
  let listing = await Listing.findById(req.params.id)
  let newReview= new Review(req.body.review)
  newReview.author=req.user._id
  listing.review.push(newReview)

  await newReview.save();
  await listing.save();
   req.flash("success","New Review created")
  res.redirect(`/listings/${listing._id}`)

}

module.exports.destroyReview=async(req,res)=>{
  let{ id, reviewId }=req.params;
  let review=await Review.findById(reviewId)
  await Listing.findByIdAndUpdate(id,{$pull:{review,reviewId}})
 await Review.findByIdAndDelete(reviewId);
  res.redirect(`/listings/${id}`)
 req.flash("success"," Review Deleted")
};