const Joi=require("joi");

const listingSchema= Joi.object({
    listing:Joi.object({
       title:Joi.string().required(),
       description:Joi.string().required(),
       location:Joi.string().required(),
       country:Joi.string().required(),
       price:Joi.number().required(),
        category: Joi.string()
            .valid(
                "Trending",
                "Rooms",
                "Iconic Cities",
                "Mountain",
                "Castle",
                "Amazing Pools",
                "Camping",
                "Farms",
                "Arctic",
                "Domes",
                "Boats"
            )
            .required()

      
    }).required()
})

reviewSchema=Joi.object({
    review: Joi.object({
      rating:Joi.number().required().min(1).max(5),
      comment:Joi.string().required()
    }).required()
})

module.exports = { listingSchema, reviewSchema };