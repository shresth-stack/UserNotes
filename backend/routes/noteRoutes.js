const express = require("express");

const NoteModel = require("../models/NoteModel");
const auth = require("../middleware/authMiddleware");

const noteRouter = express.Router();

noteRouter.use(auth);

noteRouter.post("/", async (req, res) => {

  try {

    const { title, content } = req.body;

    if (!title.trim() || !content.trim()) {

      return res.send({

        message: "Title and Content are required"

      });

    }

    const note = new NoteModel({

      title,
      content,
      userId: req.userId

    });

    await note.save();

    res.send({

      message: "Note Created"

    });

  }

  catch (err) {

    res.send(err);

  }

});
noteRouter.get("/", async (req, res) => {

  try {

    const notes = await NoteModel.find({
      userId: req.userId
    });

    res.send(notes);

  } catch (err) {

    res.send(err);

  }

});

noteRouter.put("/:id", async (req, res) => {

  try {

    await NoteModel.findByIdAndUpdate(
      req.params.id,
      req.body
    );

    res.send({
      message: "Updated Successfully"
    });

  } catch (err) {

    res.send(err);

  }

});

noteRouter.delete("/:id", async (req, res) => {

  try {

    await NoteModel.findByIdAndDelete(
      req.params.id
    );

    res.send({
      message: "Deleted Successfully"
    });

  } catch (err) {

    res.send(err);

  }

});

module.exports = noteRouter;