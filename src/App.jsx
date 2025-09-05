import React, { useState } from "react";
import "./App.css";

function App() {
  const [marks, setMarks] = useState({
    subject1: "",
    subject2: "",
    subject3: "",
    subject4: "",
    subject5: "",
  });
  const [result, setResult] = useState(null);

  // handle input change
  const handleChange = (e) => {
    setMarks({ ...marks, [e.target.name]: e.target.value });
  };

  // calculate percentage
  const calculate = () => {
    const values = Object.values(marks).map(Number);
    if (values.some(isNaN)) {
      alert("Please enter all marks in numbers!");
      return;
    }

    const total = values.reduce((a, b) => a + b, 0);
    const percentage = (total / (values.length * 100)) * 100;

    setResult({
      total,
      percentage: percentage.toFixed(2),
      status: percentage >= 40 ? "Pass ✅" : "Fail ❌",
    });
  };

  // clear all inputs and result
  const clearAll = () => {
    setMarks({
      subject1: "",
      subject2: "",
      subject3: "",
      subject4: "",
      subject5: "",
    });
    setResult(null);
  };

  return (
    <div className="App">
      <h1>🎓 Student Percentage Calculator</h1>

      <div className="form">
        {Object.keys(marks).map((sub, index) => (
          <input
            key={index}
            type="number"
            placeholder={`Enter marks for Subject ${index + 1}`}
            name={sub}
            value={marks[sub]}
            onChange={handleChange}
          />
        ))}
      </div>

      <div className="buttons">
        <button onClick={calculate} className="calculate-btn">
          Calculate
        </button>
        <button onClick={clearAll} className="clear-btn">
          Clear
        </button>
      </div>

      {result && (
        <div className="output">
          <h3>Total Marks: {result.total}</h3>
          <h3>Percentage: {result.percentage}%</h3>
          <h3>Result: {result.status}</h3>

          {/* Recalculate button appears only after result */}
          <button onClick={calculate} className="recalc-btn">
            Recalculate
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
