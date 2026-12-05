import mongoose from "mongoose";
const postsSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    tags:{
        type:[String],
        default:[]
    },
    content:{
        type:String,
        required:true
    },
    author:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"User",
       required:true
    },
    likedby:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
    }]
},{timestamps:true});

export const CommunityPost = mongoose.model("CommunityPost", postsSchema);