const express = require('express');
const hostRouter = express.Router();

const hostController = require('../controller/hostController');

hostRouter.get("/add-home",hostController.getAddHomes);
hostRouter.post("/add-home",hostController.postAddHomes);
hostRouter.get("/host-homes",hostController.getHostHomes);
hostRouter.get("/edit-home/:homeId",hostController.getEditHome);
hostRouter.post("/edit-home",hostController.postEditHome);
hostRouter.post("/delete-home/:homeId",hostController.postDeleteHome);

exports.hostRouter = hostRouter;
