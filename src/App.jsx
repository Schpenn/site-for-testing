import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Button } from "@digdir/designsystemet-react";

import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Testpage from "./testpage";

function Home({ count, setCount }) {
  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div
        style={{ justifyContent: "center", display: "flex" }}
        className="card"
      >
        <Button onClick={() => setCount((count) => count + 1)}>
          Count is {count}
        </Button>
      </div>

      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <Link to="/testpage">Go to Test Page</Link>
    </>
  );
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home count={count} setCount={setCount} />} />
        <Route path="/testpage" element={<Testpage />} />
      </Routes>
    </Router>
  );
}

export default App;
