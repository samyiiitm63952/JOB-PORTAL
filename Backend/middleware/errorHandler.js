export const notFoundHandler = (req,res,next)=>{
    res.status(404).json({
        success:false,
        message:`Invalid URL ${req.originalUrl}` 
    })
}
export const errorHandler = (err,req,res,next)=>{
    let statusCode = err.statusCode || 500;
    let message = err.message||"Internal Server Error"
    if(err.name === "CastError"){
        statusCode = 400;
        message = "Invalid resource ID"
    }
    else if(err.code === 11000){
        statusCode = 409
        message = "Duplicate field value"
    }
    else if(err.name === "JsonWebTokenError" || err.name === "TokenExpiredError"){
        statusCode = 401
        message = "Invalid or Expired token"
    }
    console.error(err);
    res.status(statusCode).json({
        success:false,
        message
    })
}