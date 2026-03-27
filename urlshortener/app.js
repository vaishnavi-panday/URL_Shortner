import express from "express";
import "dotenv/config"
import {shortenerRoutes} from "./routes/shortener.routes.js"
const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(shortenerRoutes)
app.set("view engine" , "ejs");
const PORT = process.env.PORT || 3002 ;app.listen(PORT , ()=>{
    console.log(`server is listening on port ${PORT}`)
})