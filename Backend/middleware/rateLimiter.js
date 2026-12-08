import rateLimit from "express-rate-limit";

export const aiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20, // max 20 requests per IP in 15 min
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many AI requests. Please try again after 15 minutes.",
  },
});

export const authRateLimiter = rateLimit({
  windowMs:60*60*1000,
  max:10,
  standardHeaders:true,
  legacyHeaders:false,
  message:{
    success:false,
    message:"Too many auth attempts. Please try again later"
  }
})