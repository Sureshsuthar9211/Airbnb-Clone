const express = require('express');

const storeController = require('../controller/storeController');

const storeRouter = express.Router();

storeRouter.get("/",storeController.getHomes);
storeRouter.get("/homeDetails/:homeId",storeController.getHomeDetails);
storeRouter.get("/bookings",storeController.getBookings);
storeRouter.get("/favorite",storeController.getFavoriteList);
storeRouter.post("/favorite",storeController.postAddToFavorite);
storeRouter.post("/remove-favorite/:homeId",storeController.postRemoveFavorite);
storeRouter.get("/rules/:homeId",storeController.getHouseRules);


module.exports = storeRouter;
