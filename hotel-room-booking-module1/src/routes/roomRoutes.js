const express = require("express");
const {
  createRoom,
  getRooms,
  getRoomById,
  updateRoom,
  deleteRoom
} = require("../controllers/roomController");
const validate = require("../middleware/validate");
const {
  createRoomRules,
  updateRoomRules,
  idRules,
  listRoomRules
} = require("../validators/roomValidators");

const router = express.Router();

router.route("/")
  .post(createRoomRules, validate, createRoom)
  .get(listRoomRules, validate, getRooms);

router.route("/:id")
  .get(idRules, validate, getRoomById)
  .put(updateRoomRules, validate, updateRoom)
  .delete(idRules, validate, deleteRoom);

module.exports = router;