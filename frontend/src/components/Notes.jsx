import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "../context/UserContext";

function Notes() {

  const [notes, setNotes] = useState([]);

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  const { user } = useContext(UserContext);

  useEffect(() => {

    const token = localStorage.getItem("token");

    axios.get("http://localhost:3000/notes", {

      headers: {
        authorization: token
      }

    })

    .then((res) => {

      if (Array.isArray(res.data)) {

        setNotes(res.data);

      }

      else {

        setNotes([]);

      }

    })

    .catch((err) => {

      console.log(err);

    });

  }, []);

  // DELETE NOTE
  const handleDelete = (id) => {

    const token = localStorage.getItem("token");

    axios.delete(

      `http://localhost:3000/notes/${id}`,

      {
        headers: {
          authorization: token
        }
      }

    )

    .then(() => {

      window.location.reload();

    })

    .catch((err) => {

      console.log(err);

    });

  };

  // START EDITING
  const handleEdit = (note) => {

    setEditingId(note._id);

    setEditTitle(note.title);

    setEditContent(note.content);

  };

  // SAVE EDIT
  const handleSave = (id) => {

    const token = localStorage.getItem("token");

    axios.put(

      `http://localhost:3000/notes/${id}`,

      {
        title: editTitle,
        content: editContent
      },

      {
        headers: {
          authorization: token
        }
      }

    )

    .then(() => {

      window.location.reload();

    })

    .catch((err) => {

      console.log(err);

    });

  };

  return (

    <div className="mt-6">

      <h1 className="text-2xl font-bold mb-4">
  Your Notes
</h1>

{notes.length === 0 && (

  <div className="bg-white p-8 rounded shadow text-center">

    <h2 className="text-xl font-semibold mb-2">
      No notes yet 
    </h2>

    <p className="text-gray-500">
      Create your first note above.
    </p>

  </div>

)}

      {

        notes.map((note) => (

          <div
            key={note._id}
            className="border rounded p-4 shadow mb-4 bg-white"
          >

            {

              editingId === note._id ?

              (

                <>

                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                  />

                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="border p-2 w-full mb-3 rounded"
                  />

                  <button
                    onClick={() => handleSave(note._id)}
                    className="bg-green-500 text-white px-4 py-2 rounded mr-2 active:scale-95 hover:bg-blue-500"
                  >
                    Save
                  </button>

                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-500 text-white px-4 py-2 rounded active:scale-95 hover:bg-blue-500"
                  >
                    Cancel
                  </button>

                </>

              )

              :

              (

                <>

                  <h2 className="text-xl font-bold">
                    {note.title}
                  </h2>

                  <p className="mt-2">
                    {note.content}
                  </p>

                  <p className="text-gray-500 mt-2 mb-4">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </p>

                  <button
                    onClick={() => handleEdit(note)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded mr-2 active:scale-95 hover:bg-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(note._id)}
                    className="bg-red-500 text-white px-4 py-2 rounded active:scale-95 hover:bg-blue-500"
                  >
                    Delete
                  </button>

                </>

              )

            }

          </div>

        ))

      }

    </div>

  );

}

export default Notes;