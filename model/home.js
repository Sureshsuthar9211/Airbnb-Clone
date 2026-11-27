const mongoose = require("mongoose");

const homeSchema = mongoose.Schema({
    houseName : {
        type : String,
        required : true,
    },
    address : {
        type : String,
        required : true,
    },
    price : {
        type : Number,
        required : true, 
    },
    photo : String,
    description : String,
});

module.exports = mongoose.model('home', homeSchema);