What is the use of mongoose libary ?

Schemas: You define the shape of your documents (fields, types, defaults, required fields), so data stays consistent.
Validation: Built-in rules like required, min, max, enum, match, plus custom validators, run before anything is saved.
Models with simple query methods: find, findById, updateOne, deleteMany and so on, with a chainable query builder (.where().sort().limit()).

Encrypting password using bcrypt.js. 


Cookie : 
Serever will create a secreat key using JWT and send back to client using this method  res.cookie("token","nsdciudsudhcjbsdncbsdgcbc"); 

And this cookie will store on user side so it wil help for sendng cookie to subsequent req.


and while reading the cookie for each req from user side we have to use cookie-parser package .  




