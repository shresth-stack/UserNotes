import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const { setUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleLogin = () => {

    axios.post(
      "http://localhost:3000/users/login",
      {
        email,
        password
      }
    )

    .then((res) => {

      setMessage(res.data.message);

      if (res.data.token) {

        localStorage.setItem(
          "token",
          res.data.token
        );

        const userData = {

          name: res.data.name,
          email: res.data.email

        };

        setUser(userData);

        localStorage.setItem(
          "user",
          JSON.stringify(userData)
        );

        navigate("/");

      }

    })

    .catch((err) => {

      console.log(err);

      setMessage("Something went wrong");

    });

  };

  return (

    <div className="flex justify-center items-center min-h-screen bg-gray-100">

      <div className="bg-white p-8 rounded shadow w-96">

        <h1 className="text-3xl font-bold mb-6 text-center">
          Login
        </h1>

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
          onClick={handleLogin}
          className="bg-blue-500 text-white w-full p-2 rounded active:scale-95"
        >
          Login
        </button>

        <p className="mt-4 text-center text-red-500">
          {message}
        </p>

      </div>

    </div>

  );

}

export default Login;