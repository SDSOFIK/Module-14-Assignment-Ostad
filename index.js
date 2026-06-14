const express = require("express");
const cookieParser = require("cookie-parser");const app = express();
const PORT = 5000;
const logger = require("./middleware/logger")

const homeRouter = require("./routes/homeRoute")
const userRoute = require("./routes/userRoute")
const loginRoute = require("./routes/loginRoute")

app.use(express.json());
app.use(cookieParser());
app.use(logger);

app.use("/",homeRouter )
app.use("/", userRoute)
app.use("/", loginRoute)



app.listen(PORT , ()=>{
    console.log("Server is Running .............")
});