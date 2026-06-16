import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {

  const { user } = useContext(UserContext);

  return (

    <div className="bg-white p-6 rounded shadow mt-6">

      <h1 className="text-3xl font-bold mb-4">
        User Profile
      </h1>

      <p className="text-xl mb-2">
        Name: {user?.name}
      </p>

      <p className="text-xl">
        Email: {user?.email}
      </p>

    </div>

  );

}

export default Profile;