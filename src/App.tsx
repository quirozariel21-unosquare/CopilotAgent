import { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <main className="welcome">
      <div className="welcome__badge">
        <span className="welcome__badge-dot" aria-hidden="true" />
        Ready for your next idea
      </div>
      <h1>
        Build something
        <br />
        <span>remarkable.</span>
      </h1>
      <p className="welcome__description">
        Your React and TypeScript workspace is ready. Start editing{" "}
        <code>src/App.tsx</code> to make it yours.
      </p>
      <button className="welcome__button" onClick={() => setCount((value) => value + 1)}>
        Clicked {count} {count === 1 ? "time" : "times"}
        <span aria-hidden="true"> ↗</span>
      </button>
      <p className="welcome__hint">
        Edit, save, and watch your app update instantly.
      </p>
    </main>
  );
}

export default App;
