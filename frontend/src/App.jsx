import { useEffect, useState } from 'react';
import { checkHealth } from './services/healthService';

function App() {
  const [status, setStatus] = useState('Đang kiểm tra...');

  useEffect(() => {
    checkHealth()
      .then((data) => setStatus(`Kết nối được: ${data.status}`))
      .catch((err) => setStatus(`Lỗi kết nối: ${err.message}`));
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Coffee Inventory</h1>
      <p>Backend: {status}</p>
       <p>Frontend: {status}</p>
    </div>
  );
}

export default App;