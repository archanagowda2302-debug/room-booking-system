const validateUser = (req, res, next)=> {
    if(!username || !email || !password){
        return res.status(400).json({mesage:"all fields are required"})

    }
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email))
{
    return res.status(400).json({message: "invalid email format"})
}
if(password.length<6){
    return res.status(400).json({message:"password mus be atleast 8 characters"})
}
next();
}
module.exports = validateUser;