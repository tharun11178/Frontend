import { useState } from 'react'
function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="sma-counter-box">
      <p>Count: {count}</p>
      <button
        className="sma-btn sma-btn-primary"

        onClick={() => setCount(count + 1)}
      >
        Add
        <span className="sma-btn-icon">+</span>
      </button>
    </div>
  );
}
export default Counter