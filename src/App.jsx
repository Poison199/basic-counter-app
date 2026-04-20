import { useState } from "react";
import DecreaseBtn from "./components/DecreaseBtn";
import IncreaseBtn from "./components/IncreaseBtn";
import ResetBtn from "./components/ResetBtn";

function App() {
  const [number, setNumber] = useState(0);
  function increaseNum() {
    setNumber((number) => number + 1);
  }

  function decreaseNum() {
    setNumber((number) => number - 1);
  }

  function onReset() {
    setNumber(0);
  }
  return (
    <div>
      <div className="container">
        <div className="header">Counter app</div>
        <div className="controls">
          <DecreaseBtn onClick={decreaseNum} />
          <div className="number">{number}</div>
          <IncreaseBtn onClick={increaseNum} />
        </div>
        <ResetBtn onClick={onReset} />
      </div>
    </div>
  );
}

export default App;
