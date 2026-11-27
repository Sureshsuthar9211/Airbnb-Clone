const path = require('path');


//require.main.filename = C:\Users\Welcome\Desktop\Node js\chapter10-Express.js DeeDive\app.js
//path.dirname(require.main.filename) = C:\Users\Welcome\Desktop\Node js\chapter10-Express.js DeeDive

exports.rootDir = path.dirname(require.main.filename);