
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"//server se user ka browser ke ander ki cookie  access aur  set krne ke liye

const app = express();

app.on("error", (err) => {
    console.log("ERROR:", err);
    throw err;
});

app.use(cors({
  origin: process.env.CORS_ORIGIN,
  credentials :true  
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true, limit:"16kb"}))
app.use(express.static("public"))//files in public folder will be served as static files
app.use(cookieParser())


// routes import
import userRouter from "./routes/user.routes.js";

// routes declaration
app.use("/api/v1/users", userRouter);

export { app };