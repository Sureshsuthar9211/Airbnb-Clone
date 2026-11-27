const { check, validationResult } = require("express-validator");
const User = require("../model/user");
const bcrypt = require('bcryptjs');

exports.getLogin = (req, res, next)=>{
    res.render("auth/login", {
    editing : false,
    pageTitle: "Login",
    currentPage: "Login",
    isLoggedIn : req.isLoggedIn,
    errors : [],
    oldInput : { email : ""},
    user : {},
  });
};

exports.postLogin = async (req, res, next)=>{
  const { email, password } = req.body;
  const userFound = await User.findOne({ email });
  console.log("req body : ", req.body);
  if(!userFound){
    return res.status(422).render('auth/login', {
      editing : false,
      pageTitle: "Login",
      currentPage: "Login",
      isLoggedIn : false,
      errors : ["User does not exist"],
      oldInput : { email },
      user : {},
    })
  };

  const isMatch = await bcrypt.compare(password, userFound.password);
  if(!isMatch){
    return res.status(422).render('auth/login', {
      editing : false,
      pageTitle: "Login",
      currentPage: "Login",
      isLoggedIn : false,
      errors : ["Incorrect password"],
      oldInput : { email },
      user : {},
    });
  };
  
  req.session.isLoggedIn = true;
  req.session.userID = userFound._id.toString();
  await req.session.save();

  res.redirect('/');
};

exports.postLogout = (req, res, next)=>{
  req.session.destroy(()=>{
    res.redirect("/login");
  });
};


exports.getSignup = (req, res, next)=>{
    res.render("auth/signup", {
    editing : false,
    pageTitle: "Sign-up",
    currentPage: "Sign-up",
    isLoggedIn : req.isLoggedIn,
    oldInput : { firstName : "", lastName : "", email : "", password : "", userType : "", terms : "" },
    user : {},
  });
};

exports.postSignup = [
  check("firstName")
  .trim()
  .notEmpty()
  .withMessage('First name is required')
  .isLength({ min : 3 })
  .withMessage('First name must be at least 3 characters long')
  .matches(/[A-Z]/)
  .withMessage('First name must be contain capital latter'),
  
  check("lastName")
  .trim()
  .notEmpty()
  .withMessage('Last name is required')
  .isLength({ min : 3 })
  .withMessage('Last name must be at least 3 characters long')
  .matches(/[A-Z]/)
  .withMessage('Last name must be contain capital latter'),

  check("email")
  .trim()
  .isEmail()
  .withMessage('Plaese enter a valid email')
  .normalizeEmail(),

  check("password")
  .isLength({ min : 8 })
  .withMessage('Password must be at least 8 characters long')
  .matches(/[A-Z]/)
  .withMessage('Password should contain at least one Uppercase alphabet')
  .matches(/[a-z]/)
  .withMessage('Password should contain at least one Lowercase alphabet')
  .matches(/[0-9]/)
  .withMessage('Password should contain at least one number')
  .matches(/[!@#$%^&*()_.]/)
  .withMessage('Password should contain at least one special character'),

  check("confirmPassword")
  .trim()
  .custom((value, { req })=>{
    if(value !== req.body.password){
      throw new Error('Password do not match');
    };
    return true;
  }),

  check("userType")
  .notEmpty()
  .withMessage('User type is required')
  .isIn(['guest', 'host'])
  .withMessage('Invalid user type'),

  check("terms")
  .notEmpty()
  .withMessage('You must accept terms and conditions')
  .custom(( value ) => {
    if( value !== 'on' ){
      throw new Error('You must accept terms and conditions');
    };
    return true;
  }),
  
  (req, res, next)=>{
    const { firstName, lastName, email, password, userType, terms } = req.body;
    const errors = validationResult(req);

    //server side checking
    if(!errors.isEmpty()){
      return res.status(422).render("auth/signup", {
        editing : false,
        pageTitle: "Sign-up",
        currentPage: "Sign-up",
        isLoggedIn : req.isLoggedIn,
        errors : errors.array().map(err => err.msg),
        oldInput : { firstName, lastName, email, password, userType, terms },
        user : {},
      });
    };

    bcrypt.hash(password, 12).then(hashedPassword => {
      const user = new User({ firstName, lastName, email, password : hashedPassword, userType, terms });
      return user.save();
    }).then((user)=>{
      req.session.isLoggedIn = true;
      req.session.user = user._id.toString();
      req.session.save();
    }).then(()=>{
      res.redirect('/');
    }).catch(err=>{
      return res.status(422).render("auth/signup", {
          editing : false,
          pageTitle: "Sign-up",
          currentPage: "Sign-up",
          isLoggedIn : req.isLoggedIn,
          errors : [err.message],
          oldInput : { firstName, lastName, email, password, userType, terms },
          user : {},
        });
    });
  }
];


exports.loadUser = async (req, res, next)=>{

  try{
    if(req.session.userID){
      const user = await User.findById(req.session.userID).populate('favoriteHomes');
      req.user = user;
    }
    next();
  } catch(err){
    next(err);
  };
};