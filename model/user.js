const { default: mongoose } = require("mongoose");

const userSchema = mongoose.Schema({
    firstName : {
        type : String,
        required : [true, 'First name is required'],
    },
    lastName : {
        type : String,
    },
    email : {
        type : String,
        required : [true, 'Email is required'],
        unique : true,
    },
    password : {
        type : String,
        required : [true, 'Password is required'],
    },
    userType : {
        type : String,
        enum : ['guest', 'host'],
        default : 'guest'
    },
    terms : {
        type : String,
        required : [true, 'Must accept terms and condition'],
    },
    favoriteHomes : [{
        type : mongoose.Schema.Types.ObjectId,
        ref : 'home',
    }],
});

module.exports = mongoose.model("User", userSchema);