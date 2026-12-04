import {Review} from "../models/Review.model.js"

export const getReviews = async(req,res)=>{
    try{
        const reviews = await Review.find().populate({
                path:"user",
                select:"fullname role profile.profilePhoto profile.bio"
            }).sort({rating:-1});
        return res.status(200).json({
            message:"here are Latest review",
            success:true,
            count:reviews.length,
            reviews
        });
    }catch(e){
        console.log(e);
        return res.status(404).json({
            message:"Something Went wrong",
            success:false
        })
    }
}

export const postReview = async(req,res)=>{
    try{
        const {text,rating} = req.body;
        if(!text || !rating){
            return res.status(400).json({
                message:"Submit Again",
                success:false
            })
        }
        if(rating<1 || rating >5){
            return res.status(400).json({
                message:"Rating must be in between 1 and 5",
                success:false
            })
        }
        const review = await Review.create({
            reviewtext: text,
            rating,
            user:req.id
        })
        return res.status(200).json({
            message:"Thanks for your true feelings",
            success:true
        })
    }
    catch(e){
        console.log(e);
        return res.status(500).json({
            message:"Server Error",
            success:false
        })
    }
}