
const validator = require("validator");
 
const validateSignUpData = (req,res) =>{
      const {firstname,lastname,email,password} = req.body;
      if(!firstname || !lastname){
        throw new Error("Name is missing");
      }
      if(!email || !validator.isEmail(email)){
        throw new Error("Email is Not correct");
      }
      // if(!password || !validator.isStrongPassword(password)){
      //   throw new Error("password is Not correct");
      // }

}

const validateSignInData = (req,res) =>{
      const {email,password} = req.body;
      if(!email || !validator.isEmail(email)){
        throw new Error("Invalid credentials");
      }
      // if(!password || !validator.isStrongPassword(password)){
      //   throw new Error("password is Not correct");
      // }
}


module.exports = {
    validateSignUpData,
    validateSignInData
}
