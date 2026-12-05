import { CommunityPost } from "../models/community_posts.models.js";

export const createpost = async(req,res)=>{
    try{
         const {title,content,tags}  = req.body;
    if(!title || !content){
        return res.status(400).json({
            message:"Fields received empty",
            success:false
        })
    }
    const tagsArray = Array.isArray(tags) ? tags : tags ? tags.split(",").map(t => t.trim()).filter(Boolean) : [];
    const Commpost = await CommunityPost.create({
        title,
        content,
        author:req.id,
        tags:tagsArray
    })
    return res.status(200).json({
        message:"posted",
        success:true,
        Commpost
    })
    }catch(e){
        console.log(e);
        return res.status(500).json({
            message:"Something went wrong",
            success:false,
            
        })
    }
}

export const getAllPosts = async(req,res)=>{
    try{
        const allposts = await CommunityPost.find().populate({
        path:"author",
        select:"fullname profile.profilePhoto role"
    }).sort({createdAt:-1}).limit(30);
    return res.status(200).json({
        message:"Enojoy Your posts",
        success:true,
        allposts
    })
    }catch(e){
        console.log(e);
        return res.status(500).json({
            message:"Internal Server Error",
            success:false
        })
    }
}

export const togglelikepost = async(req,res)=>{
    try{
        let post = await CommunityPost.findById(req.params.id);
        if(!post){
            return res.status(404).json({
                message:"Post not found or removed",
                success:false
            })
        }
        const isliked = post.likedby.some(id => id.toString() === req.id);
        if(isliked){
            post.likedby = post.likedby.filter(item => item.toString()!== req.id);
        }
        else {
           post.likedby.push(req.id);
        }
        await post.save();
        return res.status(200).json({
            message:"Done bhai",
            success:true,
            likedby: post.likedby
        })

    }catch(e){
        console.log(e);
        return res.status(500).json({
            message:"Internal Server Error",
            success:false
        })
    }
    
}

export const deletePost = async(req,res)=>{
    try{
        const post = await CommunityPost.findById(req.params.id);
        if(!post || post.author.toString() !== req.id){
            return res.status(404).json({
                message:"Something went wrong",
                success:false
            })
        }
        await CommunityPost.findByIdAndDelete(req.params.id);
        return res.status(200).json({
            message:"Hi Post Deleted Successfully",
            success:true
        })
    }catch(e){
        console.log(e);
        return res.status(500).json({
            message:"Internal Server Error"
        })
    }
}