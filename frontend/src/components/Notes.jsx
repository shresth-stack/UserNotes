import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { UserContext } from "../context/UserContext";

function Notes() {

  const [notes, setNotes] = useState([]);

  const { user } = useContext(UserContext);

  useEffect(() => {

    const token = localStorage.getItem("token");

    axios.get("http://localhost:3000/notes", {
      headers: {
        authorization: token
      }
    })
    .then((res) => {

  console.log("Response:", res.data);

  if (Array.isArray(res.data)) {
    setNotes(res.data);
  } else {
    setNotes([]);
  }


    })
    .catch((err) => {
      console.log(err);
    });

  }, []);

  return (

    <div className="mt-6">

      <h1 className="text-2xl font-bold mb-4">
        Welcome {user.name}
      </h1>

      {notes.map((note) => (

        <div
          key={note._id}
          className="border rounded p-4 shadow mb-4 bg-white"
        >

          <h2 className="text-xl font-bold">
            {note.title}
          </h2>

          <p>{note.content}</p>

          <p className="text-gray-500">
            {new Date(note.createdAt).toLocaleDateString()}
          </p>

        </div>

      ))}

    </div>
  );
}

export default Notes;