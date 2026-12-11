const express = require("express");
const connectDB = require('./config/database');
const User = require('./models/user');
const { validateSignUpData,validateSignInData } = require('./utils/validation.js');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const app = express();

const PORT = "7777";

//Which wil work for all routes , and convert json to js object
app.use(express.json());
app.use(cookieParser());

app.post('/signup', async (req, res) => {
    try {
        const userObj = req.body;
        const {firstname,lastname,gender,age,email,password} = req.body;
        //validating signup
        validateSignUpData(req);
        //encrypt pasword:
        const encPassword = await bcrypt.hash(password,10);
        console.log("encryptio password",encPassword);
        const user = new User({
            firstname,
            lastname,
            gender,
            age,
            email,
            password:encPassword
        });
        await user.save();
        res.send("User inserted succesfully");
    } catch (err) {
        res.status(500).send("User not inserted succesfully," + err)
    }

});

app.post('/signin', async (req, res) => {
    try {
   
        const {email, password} = req.body;
        //validating signup
        validateSignInData(req);

        const user = await User.findOne({email});
            console.log("isUserExist",user);
            if(!user){
                throw new Error("InValid credentials")
            }
            const isPasswordValid = bcrypt.compare(password, user.password); 
            if(isPasswordValid){
                const token = jwt.sign({ _id: user._id }, "BASA")
                console.log("JWT token",token);
                
                res.cookie("token",token);
                res.send("User Logined succesfully");
            }else{
                throw new Error("InValid credentials")
            }
       
    } catch (err) {
        res.status(500).send("InValid credentials," + err)
    }

});


app.get('/profile',async (req,res) =>{
   try{
      const cookies = req.cookies;
      const {token} = cookies;
      const decodedMessage = jwt.verify(token,"BASA");
       const {_id} = decodedMessage;
       const user = await User.findById(_id);
         console.log("decodedMessage",user)
         if(!user){
            throw new Error("Invalid USER");
         }
      res.send(user);
   }catch(err){
res.status(500).send("InValid cookies," + err)
   } 
})


app.get("/getUers", async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json({ errorcode: 0, users })
    } catch (err) {
        res.status(500).send("Users not fetched");
    }
})

app.patch('/userupdate', async (req, res) => {
    try {
        const userId = req.body.userId;
        const updateData = req.body;
        const ALLOWED_UPDATES = ["userId", "firstname", "lastname", "gender", "age", "skills"];
        const isAllowed = Object.keys(updateData).every((k) => ALLOWED_UPDATES.includes(k));
        console.log("userupdate", isAllowed);
        if (!isAllowed) {
            throw new Error("User update is not allowed ");
        }
        if (updateData.skills.length > 10) {
            throw new Error("User Skills must be less than 10");
        }
        await User.findByIdAndUpdate(userId, updateData, { runValidators: true });
        res.send("User updated succesfully")
    } catch (err) {
        console.log("Error", err)
        res.status(500).send("User not updated succesfully," + err);
    }
})

app.delete('/deleteUser', async (req, res) => {
    try {
        const userId = req.body.userId;
        await User.findByIdAndDelete(userId);
        res.send("User deleted succesfully");
    } catch (err) {
        res.status(500).send("User not deleted," + err);
    }
})

connectDB().then(() => {
    console.log("Database connection is established");
    app.listen(PORT, () => {
        console.log("App is listening on port," + PORT)
    })
}).catch(err => {
    console.error("Database connection is error", err)
})

