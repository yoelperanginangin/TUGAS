import { useState } from 'react'

function App() {
  // Membuat state count
  const [count, setCount] = useState(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '100px' }}>
      <h1>React Count Button</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(count - 1)} style={{ marginLeft: '10px' }}>Kurang</button>
      <button onClick={() => setCount(0)} style={{ marginLeft: '10px' }}>Reset</button>
    </div>
  )
}

export default App
