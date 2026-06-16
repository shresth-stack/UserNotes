import { useState } from "react";
import axios from "axios";

function AddNote() {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleAddNote = () => {

    if (!title.trim() || !content.trim()) {

      setMessage("Title and Content cannot be empty");

      return;

    }

    const token = localStorage.getItem("token");

    axios.post(

      "http://localhost:3000/notes",

      {
        title,
        content
      },

      {
        headers: {
          authorization: token
        }
      }

    )

    .then(() => {

      setMessage("");

      setTitle("");

      setContent("");

      window.location.reload();

    })

    .catch((err) => {

      console.log(err);

      setMessage("Something went wrong");

    });

  };

  return (

    <div className="bg-white p-6 rounded shadow mt-6">

      <h1 className="text-2xl font-bold mb-4">
        Add Note
      </h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border p-2 w-full mb-4 rounded"
      />

      <textarea
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border p-2 w-full mb-4 rounded"
      />

      <button
        onClick={handleAddNote}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Add Note
      </button>

      {

        message && (

          <p className="text-red-500 mt-4">

            {message}

          </p>

        )

      }

    </div>

  );

}

export default AddNote;