const mongoose=require("mongoose")
const Schema =mongoose.Schema
const Review=require("../Models/review.js")
const listingSchema = new Schema({
    title:{
       type:String,
        required:true,
    },
    description:String,
    image:{
        url:String,
        filename:String
       },
    price:Number,
    location:String,
    country:String,
     category:{
        type:String,
        enum:[
            "Trending",
            "Rooms",
            "Iconic Cities",
            "Mountain",
            "Amazing Pools",
            "Castle",
            "Camping",
            "Farms",
            "Arctic",
            "Domes",
            "Boats"
        ],
        default:"Trending"
    },
    review:[
        {
            type:Schema.Types.ObjectId,
             ref:"Review",
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },
    coordinates:{
        type:[Number],
        required:true
    },
    geometry:{
    
 
    type: {
      type: String, // Don't do `{ location: { type: String } }`
      enum: ['Point'], // 'location.type' must be 'Point'
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
    
}
})

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
         await Review.deleteMany({_id:{$in:listing.review}})
    }
 
})

const Listing=mongoose.model("Listing",listingSchema);

module.exports=Listing;