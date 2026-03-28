const express= require("express");
const{ handlegenerateNewurl,handlegetanalytics } =require("../controller/url");

const router=express.Router();

router.post("/",handlegenerateNewurl);

router.get('/analytics/:shortId',handlegetanalytics);

module.exports=router;