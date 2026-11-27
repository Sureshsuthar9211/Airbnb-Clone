const express = require("express");
const app = express();
const { default: mongoose } = require("mongoose");
const multer = require('multer');

require('dotenv').config();

//mongoDB database path uri
const DB_PATH = process.env.MONGO_URI;

const session = require('express-session');
const mongoDBstore = require('connect-mongodb-session')(session);

const { authRouter } = require("./Routes/authRouter");
const storeRouter = require("./Routes/storeRouter");
const { hostRouter } = require("./Routes/hostRouter");
const errorsController = require("./controller/errorsController");
const { loadUser } = require("./controller/authController");

const randomString =(length)=> {
  const characters = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  for(let i=0; i < length; i++){
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  };
  return result;
};

const fileStorage = multer.diskStorage({
  destination: (req, file, cb)=>{
    cb(null, "uploads/");
  },
  filename: (req, file, cb)=>{
    cb(null, randomString(10) + '-' + file.originalname);
  }
});

const fileFilter = (req, file, cb)=>{
  if(file.mimetype === 'image/jpg' || file.mimetype === 'image/png' || file.mimetype === 'image/jpeg'){
    cb(null, true);
  }else{
    cb(null, false);
  };
};

app.set("view engine", "ejs");
app.set("views", "view");

app.use(express.urlencoded());
app.use(multer({ storage: fileStorage, fileFilter : fileFilter }).single('photo'));
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));
app.use("/host/uploads", express.static("uploads"));
app.use("/homeDetails/uploads", express.static("uploads"));
app.use("/rules", express.static("rules"));

//creating collectoin on mongoDB 
const store = new mongoDBstore({
  uri : DB_PATH,
  collection : 'sessions',
});

app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});

//creating session
app.use(session({
  secret : process.env.SESSION_SECRET,
  resave : false,
  saveUninitialized : true,
  store : store,
}));
app.use(loadUser);

app.use(authRouter);
app.use(storeRouter);
app.use("/host", (req, res, next)=>{
  if(req.session.isLoggedIn){
    next();
  }else{
    return res.redirect("/login");
  };
});
app.use("/host", hostRouter);


app.use(errorsController.get404);

const PORT = process.env.PORT || 3000;

mongoose.connect(DB_PATH).then(() => {
  console.log("Successfully connected to Mongo DB");
  app.listen(PORT, () => {
    console.log(`server is running on http://localhost:${PORT}`);
  });
});
