import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  };

  const clearAll = () => {
    setInput("");
  };

  const deleteOne = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  // ✅ Keyboard Support
  useEffect(() => {
    const handleKeyDown = (e) => {
      const allowedKeys = "0123456789+-*/.";

      if (allowedKeys.includes(e.key)) {
        setInput((prev) => prev + e.key);
      }

      if (e.key === "Enter") {
        e.preventDefault();
        calculate();
      }

      if (e.key === "Backspace") {
        deleteOne();
      }

      if (e.key === "Escape") {
        clearAll();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [input]);

  return (
    <div className="container">
      <div className="calculator">
        <input
          className="display"
          value={input}
          placeholder="0"
          readOnly
        />

        <div className="buttons">
          <button onClick={clearAll} className="operator">AC</button>
          <button onClick={deleteOne} className="operator">DEL</button>
          <button onClick={() => handleClick("/")} className="operator">/</button>
          <button onClick={() => handleClick("*")} className="operator">×</button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("-")} className="operator">−</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("+")} className="operator">+</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={calculate} className="equals">=</button>

          <button onClick={() => handleClick("0")} className="zero">0</button>
          <button onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}

export default App;
