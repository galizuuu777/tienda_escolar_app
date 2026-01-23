import React, { useState } from 'react';

function Login({ setToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: username,
          password: password
        })
      });

      if (!response.ok) throw new Error();

      const data = await response.json();

      // 🔑 GUARDAR TOKEN JWT
      localStorage.setItem('token', data.access); // 👈 ESTA LÍNEA FALTABA
      setToken(data.access); // cambia de pantalla
    } catch {
      setError('Hubo un error. Verifica tus datos.');
    }
  };

  return (
    <div>
      <h1 className="cecyflix-logo">CECYCAFE</h1>
      <h2>Iniciar sesión</h2>
      <input placeholder="Usuario" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Ingresar</button>
      {error && <p>{error}</p>}
    </div>
  );
}

export default Login;


