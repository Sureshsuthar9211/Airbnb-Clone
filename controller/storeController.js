const Home = require("../model/home");
const User = require("../model/user");
const path = require('path');
const { rootDir } = require("../utils/pathUtil");

exports.getHomes = (req, res, next) => {
  Home.find().then((registeredHome) => {
    res.render("store/home", {
      registeredHome,
      pageTitle: "Home",
      currentPage: "/",
      isLoggedIn : req.session.isLoggedIn,
      user : req.user,
    });
  });
};

exports.getHomeDetails = (req, res, next) => {
  const homeId = req.params.homeId;
  Home.findById(homeId).then((home) => {
    if (!home) {
      res.redirect("/");
    } else {
      res.render("store/homeDetails", {
        home,
        pageTitle: "Home Details",
        currentPage: "/",
        isLoggedIn : req.session.isLoggedIn,
        user : req.user,
      });
    }
  });
};

exports.getBookings = (req, res, next) => {
  res.render("store/bookings", {
    pageTitle: "Bookings",
    currentPage: "Bookings",
    isLoggedIn : req.session.isLoggedIn,
    user : req.user,
  });
};

exports.getFavoriteList = async (req, res, next) => {
  console.log("request user  : ",req.user);
  res.render("store/favorite", {
    favoriteHomesList : req.user.favoriteHomes,
    pageTitle: "Favorite Home",
    currentPage: "Favorite",
    isLoggedIn : req.session.isLoggedIn,
    user : req.user,
  });
};

exports.postAddToFavorite = async (req, res, next) => {
  console.log("Post home to favorite : ", req.body.homeId);
  const homeId = req.body.homeId;
  const userId = req.user._id;
  const user = await User.findById(userId);
  if(!user.favoriteHomes.includes(homeId)){
    user.favoriteHomes.push(homeId);
    await user.save();
  };
  res.redirect("/favorite");
};

exports.postRemoveFavorite = async (req, res, next) => {
  const homeId = req.params.homeId;
  const userId = req.user._id;
  const user = await User.findById(userId);
  if(user.favoriteHomes.includes(homeId)){
    user.favoriteHomes = user.favoriteHomes.filter(fav => fav != homeId);
    await user.save();
  };
  res.redirect('/favorite');
};


exports.getHouseRules = [(req, res, next)=>{
  if(!req.session.isLoggedIn){
    return res.redirect('/login');
  };
  next();
},
(req, res, next)=>{
  const filePath = path.join(rootDir, 'rules', 'House Rules.pdf');
  res.download(filePath, 'Rules.pdf', (err) => {
    if (err) {
      console.log("Download error:", err);
    } else {
      console.log("Download successful");
    }
  });
}
];