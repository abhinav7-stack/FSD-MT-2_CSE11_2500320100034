const Room = require("../models/Room");

// POST /api/rooms - Create a room
async function createRoom(req, res, next) {
  try {
    const room = await Room.create(req.body);
    res.status(201).json({
      success: true,
      message: "Room created successfully",
      data: room
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/rooms - Get all rooms; optional status and roomType filters
async function getRooms(req, res, next) {
  try {
    const filter = {};
    if (req.query.status) filter.status = req.query.status;
    if (req.query.roomType) filter.roomType = req.query.roomType;

    const rooms = await Room.find(filter).sort({ roomNumber: 1 });
    res.status(200).json({
      success: true,
      count: rooms.length,
      data: rooms
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/rooms/:id - Get one room
async function getRoomById(req, res, next) {
  try {
    const room = await Room.findById(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: "Room not found" });
    }
    res.status(200).json({ success: true, data: room });
  } catch (error) {
    next(error);
  }
}

// PUT /api/rooms/:id - Update room details
async function updateRoom(req, res, next) {
  try {
    const room = await Room.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true, context: "query" }
    );

    if (!room) {
      return res.status(404).json({ success: false, message: "Room not found" });
    }

    res.status(200).json({
      success: true,
      message: "Room updated successfully",
      data: room
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/rooms/:id - Delete a room
async function deleteRoom(req, res, next) {
  try {
    const room = await Room.findByIdAndDelete(req.params.id);
    if (!room) {
      return res.status(404).json({ success: false, message: "Room not found" });
    }
    res.status(200).json({
      success: true,
      message: "Room deleted successfully",
      data: room
    });
  } catch (error) {
    next(error);
  }
}

module.exports = { createRoom, getRooms, getRoomById, updateRoom, deleteRoom };