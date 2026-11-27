const Home = require("../model/home");
const fs = require('fs');

exports.getAddHomes = (req, res, next) => {
  res.render("host/edit-home", {
    editing : false,
    pageTitle: "Add your home",
    currentPage: "Add Home",
    isLoggedIn : req.session.isLoggedIn,
    user : req.user,
  });
};


exports.postAddHomes = (req, res, next) => {
  console.log("New Registered home : ", req.body);
  const { houseName, address, price, description } = req.body;
  console.log("form data :",req.file);
  if(!req.file){
    return res.status(422).send("file not accepectable.");
  };
  
  const photo = req.file.path;
  const home = new Home({
    houseName,
    address,
    price,
    photo,
    description
  });
  home.save().then(()=>{
    console.log("Home added");
  });
  res.render("host/homeAdded", { 
    pageTitle: "Home added successfully",
    currentPage: "Add Home",
    isLoggedIn : req.session.isLoggedIn,
    user : req.user,
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.find().then(registeredHome => {
    res.render("host/hostHomes", {
      registeredHome,
      pageTitle: "Edit your home",
      currentPage: "Host Homes",
      isLoggedIn : req.session.isLoggedIn,
      user : req.user,
    });
  });
};



exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing;

  Home.findById(homeId).then((home) => {
    if(!home){
      console.log("Home not found for editing ");
      res.redirect('/host/host-homes');
    }
    console.log(homeId, editing, home);  
    res.render("host/edit-home", {
      home : home,
      editing : editing,
      pageTitle: "Edit your home",
      currentPage: "Host Homes",
      isLoggedIn : req.session.isLoggedIn,
      user : req.user,
    });
    
  })
};

exports.postEditHome = (req, res, next) => {
  const {id, houseName, address, price, description } = req.body;
  Home.findById(id).then(home=>{
    home.houseName = houseName;
    home.address = address;
    home.price = price;
    home.description = description;

    if(req.file){
      fs.unlink(home.photo, (err)=>{
        if(err){
          console.log("Error while deleting file.",err);
        };
      });
      home.photo = req.file.path;
    };

    home.save().then(result=>{
      console.log("Home updated successfully",result);
    }).catch(err=>{
      console.log("Error while updating home",err);
    });

  }).catch(err=>{
    console.log("Error while finding home",err)
  });

  res.redirect("/host/host-homes");
};

exports.postDeleteHome =(req,res,next)=>{
  const homeId = req.params.homeId;
  Home.findByIdAndDelete(homeId).then(()=>{
    res.redirect("/host/host-homes");
  }).catch(error =>{
    console.log("Error while deleting home.",error);
  });
};