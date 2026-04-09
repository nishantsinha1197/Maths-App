// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import Login from "./Login";
import Home from "./Home";
import Game from "./Game";

function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("login");

  // Login success
  const handleLogin = (username) => {
    setUser(username);
    setPage("home");
  };

  // Start game
  const startGame = () => {
    setPage("game");
  };

  // Logout
  const logout = () => {
    setUser(null);
    setPage("login");
  };

  return (
    <div>
      {page === "login" && <Login onLogin={handleLogin} />}

      {page === "home" && (
        <Home user={user} startGame={startGame} logout={logout} />
      )}

      {page === "game" && (
        <Game user={user} onLogout={logout} />
      )}
    </div>
  );
}

export default App;