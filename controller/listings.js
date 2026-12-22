const Listing=require("../Models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

// module.exports.index=async(req,res)=>{
//     const allListings=await Listing.find()

//     console.log("Total listings:", allListings.length);

//     if (allListings.length > 0) {
//         console.log("Image from database:", allListings[0].image);
//     }
    
//     res.render("listings/index.ejs",{allListings})
// }

// module.exports.index = async (req, res) => {
//     const { category } = req.query;

//     let allListings;

//     if (category) {
//         allListings = await Listing.find({ category });
//     } else {
//         allListings = await Listing.find({});
//     }

//     console.log("Category:", category);
//     console.log("Total listings:", allListings.length);

//     if (allListings.length > 0) {
//         console.log("Image from database:", allListings[0].image);
//     }

//     res.render("listings/index.ejs", {
//         allListings,
//         category
//     });
// };

module.exports.index = async (req, res) => {
    const { category, search } = req.query;

    let query = {};

    // Category Filter
    if (category) {
        query.category = category;
    }

    // Search Filter
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: "i" } },
            { location: { $regex: search, $options: "i" } },
            { country: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } }
        ];
    }

    const allListings = await Listing.find(query);

    res.render("listings/index.ejs", {
        allListings,
        category,
        search
    });
};

module.exports.showListings=async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate({path:"review",populate:{path:"author",
  }}).populate("owner")


  console.log("SHOW GEOMETRY:", listing.geometry); // 👈 Add this
  
  if(!listing){
      req.flash("error"," listing you requested for does not exist")
      return res.redirect("/listings")
  }
  res.render("listings/show.ejs", { listing });
};

module.exports.createListings=async (req, res,next) => {
  //  console.log("BODY:", req.body);
  //   console.log("FILE:", req.file);

  console.log("=================================");
   console.log("req.body =", req.body);
   console.log("req.body.listing =", req.body.listing);
   console.log("Selected Category =", req.body.listing.category);
   console.log("FILE =", req.file);
   console.log("=================================");

        if (!req.file) {
        return res.send("No file received by Multer");
    }



 let response= await geocodingClient.forwardGeocode({
  query: req.body.listing.location,
  limit: 2
})
  .send()
  console.log(response.body.features);
 
 

  let url=req.file.path;
  let filename=req.file.filename;
 
  const newListing = new Listing(req.body.listing);
     
  newListing.owner = req.user._id;
  newListing.image={url,filename}
  newListing.geometry= response.body.features[0].geometry;
  let SavedListing=await newListing.save();
  console.log(SavedListing);
  req.flash("success","New listing created")
  res.redirect("/listings");
  };

  module.exports.editListings=async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error"," listing you requested for does not exist")
       return res.redirect("/listings")
    }
    let OrgImageUrl=listing.image.url;
    OrgImageUrl=OrgImageUrl.replace("/upload","/upload/h_300/w_250")
    res.render("listings/edit.ejs", { listing ,OrgImageUrl});
  }

  module.exports.updateListings=async (req, res) => {
    let { id } = req.params;
    let listing=await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if(typeof req.file!=="undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }
     req.flash("success"," listing updated")
    res.redirect(`/listings/${id}`);
  };


  module.exports.deleteListings=async(req,res)=>{
      let {id}=req.params;
      let Deleted= await Listing.findByIdAndDelete(id)
       req.flash("success"," listing Deleted")
      console.log(Deleted)
      res.redirect("/listings")
  }