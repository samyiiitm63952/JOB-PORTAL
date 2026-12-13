import express from "express";
import cookieParser from "cookie-parser"
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.routes.js";
import authRoute from "./routes/auth.routes.js";
import CompanyRoute from "./routes/company.route.js"
import jobRoute from "./routes/job.route.js"
import ApplicationRouter from "./routes/application.route.js"
import ReviewRouter from "./routes/Reviews.route.js"
import chatRoute from "./routes/chat.route.js";
import CommunityRouter from "./routes/Community.route.js"
import helmet from "helmet"
import {errorHandler,notFoundHandler} from "./middleware/errorHandler.js"
import Resume_router from "./routes/ai.routes.js";


dotenv.config({})
const app = express();
const allowedOrigins =[process.env.FRONTEND_URL, "http://localhost:5173", "http://localhost:5174"];
const corsOptions = {
    origin: (origin,callback)=>{
        if(!origin || allowedOrigins.includes(origin)){
            callback(null,true)
        }
        else callback(new Error("Not allowed by cors"))
    },  // allows all origins including Postman
    credentials: true,
}
app.use(cors(corsOptions));

app.use(express.json({limit:"1mb"}));
app.use(express.urlencoded({ extended: true,limit:"1mb" }));
app.use(cookieParser());
app.use(helmet());

app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Welcome to the API!",
        timestamp: new Date().toISOString(),
        success: true,
    })
})

const PORT = process.env.PORT || 5001
app.use("/api/users", userRoute)
app.use("/api/users", authRoute);
app.use("/api/company", CompanyRoute);
app.use("/api/job", jobRoute);
app.use("/api/application", ApplicationRouter);
app.use("/api/review",ReviewRouter);
app.use("/api/chat", chatRoute);
app.use("/api/community",CommunityRouter);
app.use("/api/resume",Resume_router);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
    connectDB();
    console.log(`Server is running on port ${PORT}`);
})