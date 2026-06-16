import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Profile from "../components/Profile";
import Notes from "../components/Notes";
import AddNote from "../components/AddNote";

function Home() {

  const token = localStorage.getItem("token");

  if (!token) {

    return (

      <div className="min-h-screen flex justify-center items-center bg-gray-100">

        <div className="bg-white p-10 rounded-xl shadow-lg text-center">

          <h1 className="text-4xl font-bold text-blue-600 mb-4">
            Notes App
          </h1>

          

          <div className="flex gap-4 justify-center">

            <Link
              to="/login"
              className="bg-blue-500 text-white px-6 py-2 rounded active:scale-95"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-500 text-white px-6 py-2 rounded active:scale-95"
            >
              Register
            </Link>

          </div>

        </div>

      </div>

    );

  }

  return (

    <div className="bg-gray-100 min-h-screen">

      <Navbar />

      <div className="max-w-4xl mx-auto p-6">

        <Profile />

        <AddNote/>

        <Notes />

      </div>

    </div>

  );

}

export default Home;