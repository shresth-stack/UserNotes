import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Register() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleRegister = () => {

    axios.post("http://localhost:3000/users/register", {
      name,
      email,
      password
    })

    .then((res) => {

      setMessage(res.data.message);

      
      navigate("/login");

    })

    .catch((err) => {

      console.log(err);
      setMessage("Something went wrong");

    });

  };

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded shadow w-96">

        <h1 className="text-3xl font-bold mb-6">
          Register
        </h1>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-4 rounded"
        />

        <button
          onClick={handleRegister}
          className="bg-green-500 text-white w-full p-2 rounded active:scale-95"
        >
          Register
        </button>

        <p className="mt-4 text-center text-blue-600">
          {message}
        </p>

      </div>

    </div>

  );

}

export default Register;