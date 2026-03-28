const { Timestamp } = require("bson");
const { url } = require("node:inspector");

const mongoose=require("mongoose");

const urlSchema = new mongoose.Schema({
    shortId:{
        type: String,
        required: true,
        unique: true,
    },
    redirectURl:{
        type: String,

    },
    visitHistory:[{ timestamp:{type:Number}}],
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    },
},{timestamp:true}
);

const url1 = mongoose.model("url",urlSchema);

module.exports=url1;