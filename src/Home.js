import React from "react";

function Home({ user, startGame, logout }) {
  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h1>🏠 Home Page</h1>

      <h2>Welcome, {user} 👋</h2>
      <h3>Ready for Placement Practice?</h3>

      <button
        onClick={startGame}
        style={{ padding: "12px 25px", margin: "10px" }}
      >
        🚀 Start Aptitude Game
      </button>

      <br />

      <button
        onClick={logout}
        style={{ padding: "10px 20px", marginTop: "20px" }}
      >
        Logout
      </button>
    </div>
  );
}

export default Home;