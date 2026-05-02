import { useState } from 'react'
import StudentCard from './StudentCard'

function Toggle() {
  const [isOn, setIsOn] = useState(false)

  return (
    <div className="sma-toggle-box">
      [value && <StudentCard name="John Doe" age={20} />]

      <p>The switch is {isOn ? 'ON' : 'OFF'}</p>
    <button onClick={() => setIsOn(!isOn)}>
      {isOn ? 'ON' : 'OFF'}
    </button>
</div>
  );
}
export default Toggle