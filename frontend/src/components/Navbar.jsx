import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Navbar() {

  const { user } = useContext(UserContext);

  return (
    <div className="bg-blue-600 text-white p-4 flex justify-between">

      <h1 className="text-2xl font-bold">
        Notes Dashboard
      </h1>

      <p>{user.name}</p>

    </div>
  );
}

export default Navbar;