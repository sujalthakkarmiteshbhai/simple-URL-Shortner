const express=require("express");
const { connecttomongodb } = require("./connect");
const urlroute=require("./routes/url");
const cookiparser=require("cookie-parser")
const URL =require("./models/url");
const {restictologgerinuseronly} = require('./middleware/auth')
const staticRoute = require("./routes/staticRouter");
const userroute = require("./routes/user");
const app=express();
const port=8001;
connecttomongodb("mongodb://localhost:27017/short-url")
.then(()=> console.log('mongodb is connected'));

app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded ({extended:false}));
app.use(cookiparser())
app.use("/user",userroute);
app.use("/url",restictologgerinuseronly,urlroute);

app.get("/url/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const entry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    },
    { new: true }
  );
  
  if (!entry) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(entry.redirectURl);
});



app.use("/",staticRoute);

app.listen(port,()=>console.log("server is running"));