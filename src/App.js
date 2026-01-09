import { useState } from "react";
import "./App.css";
import News from "./components/News";

function App() {
  // State to store selected category
  const [category, setCategory] = useState("general");

  return (
    <div className="App">
      <header style={{ marginBottom: "20px" }}>
        <h1>News Intelligence Dashboard</h1>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <button onClick={() => setCategory("general")}>General</button>
          <button onClick={() => setCategory("technology")}>Technology</button>
          <button onClick={() => setCategory("sports")}>Sports</button>
        </div>
      </header>

      <News category={category} />
    </div>
  );
}

export default App;
