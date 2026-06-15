const mongoose = require("mongoose");

const noteSchema = mongoose.Schema({
    title: String,
    content: String,
    userId: mongoose.Schema.Types.ObjectId,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const NoteModel = mongoose.model("note", noteSchema);

module.exports = NoteModel;