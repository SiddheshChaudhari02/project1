const express=require("express");
const router=express.Router();
const wrapAsync =require("../utils/wrapAsync")


const Listing =require("../Models/listing.js");
const {isLoggedin,isOwner,validateListing}=require("../middleware.js");

const listingController=require('../controller/listings.js')
const multer  = require('multer')
const {storage} =require("../Cloudconfig.js")
const upload = multer({ storage })



router
.route("/")
.get(wrapAsync (listingController.index))
.post( isLoggedin,
             upload.single("listing[image]"),
               validateListing,
              wrapAsync (listingController.createListings)
  
);





//New Route

router.get("/new",isLoggedin,(req, res) => {
  
  res.render("listings/new.ejs");
});


//Show Route
router
.route("/:id")
.get( wrapAsync (listingController.showListings))
.put(isLoggedin,isOwner, upload.single('listing[image]'),validateListing,wrapAsync (listingController.updateListings))
.delete(isLoggedin,isOwner,wrapAsync (listingController.deleteListings))







//Edit Route
router.get("/:id/edit",isLoggedin,isOwner,wrapAsync (listingController.editListings));




module.exports=router;