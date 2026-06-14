const express = require("express");
const router = express.Router();

router.get("/login", (req , res)=>{
    res.cookie("user", "john", {
  httpOnly: true,
  maxAge: 24 * 60 * 60 * 1000
});
    
    res.status(200).json({
        "success": true,
        "message": "Set a cookie named user = john"
    });
});

module.exports =router;

