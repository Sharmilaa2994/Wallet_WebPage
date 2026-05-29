import React, { useState } from "react";
import Auth from "./Auth";
import Dashboard from "./Dashboard";

function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  return (
    <div>
      {user ? (
        <Dashboard user={user} setUser={setUser} />
      ) : (
        <Auth setUser={setUser} />
      )}
    </div>
  );
}

export default App;