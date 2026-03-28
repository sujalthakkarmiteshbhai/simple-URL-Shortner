const { v4: uuidv4}=require("uuid")
const user=require('../models/user')
const {setUser}=require("../service/auth");
async function handleUserSignup(req,res){
    const {name,email,password} = req.body;
    await user.create({
        name,
        email,
        password,
    });
    return res.render("/");
}
async function handleUserlogin(req,res){
    const {email,password} = req.body;
    const u=await user.findOne({
         email,
        password,
       });
       if(!u){
        return res.render("login",{
            error:"Invalid username or password "
        });
    }
    const sessionId=uuidv4();
    setUser(sessionId,u);
    res.cookie("uid",sessionId);
    return res.redirect("/")
}


module.exports={
    handleUserSignup,
    handleUserlogin,
}