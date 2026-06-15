import Navbar from "./components/Navbar";
import Profile from "./components/Profile";
import Notes from "./components/Notes";

function App() {

  return (

    <div className="min-h-screen bg-gray-100">

      <Navbar />

      <div className="max-w-4xl mx-auto p-6">

        <Profile />

        <Notes />

      </div>

    </div>

  );
}

export default App;