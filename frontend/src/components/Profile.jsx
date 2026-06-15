import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {

  const { user } = useContext(UserContext);

  return (
    <div className="bg-white shadow rounded p-4 mt-4">

      <h2 className="text-xl font-bold mb-2">
        User Profile
      </h2>

      <p>Name: {user.name}</p>

      <p>Email: {user.email}</p>

    </div>
  );
}

export default Profile;