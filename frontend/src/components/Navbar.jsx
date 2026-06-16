import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

function Navbar() {

  const { user, setUser } = useContext(UserContext);

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser({
      name: "",
      email: ""
    });

    navigate("/");

    window.location.reload();

  };

  return (

    <div className="bg-blue-600 text-white p-4 flex justify-between">

      <div>

        <h1 className="text-3xl font-bold">
          Notes Dashboard
        </h1>

        <p>
          Welcome {user?.name}
        </p>

      </div>

      <button
        onClick={handleLogout}
        className="bg-red-500 px-4 py-2 rounded active:scale-95"
      >
        Logout
      </button>

    </div>

  );

}

export default Navbar;