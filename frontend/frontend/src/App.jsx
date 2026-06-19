import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');

  // L'URL de ton API (vide en production car le front et le back seront sur le même domaine Azure)
  const API_URL = "/api/users";

  // 1. Récupérer les utilisateurs (GET)
  const fetchUsers = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Erreur de récupération:", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Ajouter un utilisateur (POST)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Nom et Email requis !");

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, age: Number(age) })
      });

      if (res.ok) {
        setName('');
        setEmail('');
        setAge('');
        fetchUsers(); // Actualise la liste
      }
    } catch (err) {
      console.error("Erreur d'ajout:", err);
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Gestion des Utilisateurs (MERN)</h1>
      
      {/* Formulaire d'ajout */}
      <form onSubmit={handleSubmit} style={{ marginBottom: '30px', display: 'flex', gap: '10px' }}>
        <input type="text" placeholder="Nom" value={name} onChange={e => setName(e.target.value)} />
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input type="number" placeholder="Âge" value={age} onChange={e => setAge(e.target.value)} />
        <button type="submit">Ajouter</button>
      </form>

      {/* Liste des utilisateurs */}
      <h2>Liste des utilisateurs dans la Base</h2>
      <ul>
        {users.map(user => (
          <li key={user._id}>
            <strong>{user.name}</strong> ({user.email}) - {user.age} ans
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;