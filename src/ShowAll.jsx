import React, { useEffect, useState } from "react";
import "./App.css"

function ShowAll() {
    //je crée des etats pour stocker et charger les données,et un état
    //d'erreur pour charger mes erreurs 
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //Au montage du composant, je charge un effet une seule fois 
  //je définis une fonction asyncrone Load qui va recuperer les données 
  useEffect(() => {
    const load = async () => {
        //je me rpepare à gerer les erreurs avec un try
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setTodos(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <p>Chargement…</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <div className="user2">
      <h1>Tous les éléments</h1>
      {todos.length === 0 ? (
        <p>Aucun élément trouvé.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <p><strong>User ID :</strong> {todo.userId}</p>
              <p><strong>ID :</strong> {todo.id}</p>
              <p><strong>Title :</strong> {todo.title}</p>
              {/* j'affiche la phrase completed et ensuite,je vérifie si todo.completed
              est vrai ,j'affiche oui sinon j'affiche non */}
              <p><strong>Completed :</strong> {todo.completed ? "Oui" : "Non"}</p>
              <hr />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ShowAll;
