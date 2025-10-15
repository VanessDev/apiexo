        //j'importe React et les hooks dont j'ai besoin
        import React, { useEffect, useState } from "react";
        // j'importe mon fichier css pour le style
        import "./App.css";

        //je creer ma fonction que j'appelle Apiexo car j'ai choisi d'afficher les titres de chaque
        //livre. j'ai mis une limite dans l'URL pour en afficher deux pour ne pas surcharger la view
        function Apiexo() {
          //je crée un etat apiexos pour stocker la liste des utilisateurs
          const [apiexos, setApiexo] = useState([]);
          //je crée un etat loading pour checker si ça charge
          const [loading, setLoading] = useState(true);
          //je crée un etat d'errreur pour garder un message d'erreur s'il ne le trouve pas
          const [error, setError] = useState(null);

          useEffect(() => {
            //au montage du composant, je charge un effet une seule fois 
            //je définis une fonction asyncrone Load qui va récuperer les données 
            const load = async () => {
              //je me prépare à gerer les erreurs avec un try 
              try {
                //je fais un fetch avec l'API pour aller recuperer les deux livres 
                const res = await fetch(
                  "https://jsonplaceholder.typicode.com/todos"
                );
                //Si la reponse n'est pas ok , je lève une erreur avec le code HTTP
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                //je transforme le code en JSON pour obtenir les données
                const data = await res.json();

                //je mets les données du tableau dans un tableau ,
                //ou un tableau vide s'il n'existe pas 
                setApiexo(data);
              } catch (e) {

                //s'il y a une erreur, je sauvegarde le message dans error
                setError(e.message);
              } finally {
                //quoi qu'il arrive je dis que le chargement est fini 
                setLoading(false);
              }
            };
            //j'execute la fonction load : va chercher les livres sur le site
            //de l'API et les ajoute dans ma liste pour les afficher à l'ecran 
            load();
            //je précise que l'effet s'execute une seule fois 
          }, []); //tableau de dépendances vide

          //si ca charge encore, j'affiche Chargement
          if (loading) return <p>Chargement…</p>;
          //S'il y a une erreur, j'ffiche Erreur
          if (error) return <p>Erreur : {error}</p>;
         //sinon je renvoie à l'interface générale 
          return (

            //j'affiche le titre de ma page H1
            <div className="user">
              <h1>Utilisateurs</h1>
              {/* S'il y a aucun livre, je l'indique à l'utilisateur */}
              {apiexos.length === 0 ? (
                <p>Aucun utilisateur trouvé.</p>

              ) : (
                //Sinon je crée une liste non ordonnée pour afficher les titres les uns
                //sous les autres avec des petits points devant chaque ligne

                <ul className="gap">
                  {/* Pour chaque livre, je crée une liste avec une clé unique et j'affiche 
                  seulement le titre */}
                  {apiexos.map((apiexo) => (
                    //je ferme la liste
                    <li key={apiexo.id}>{apiexo.title}</li>
                  ))}
                </ul>
              )}
            </div>
          );
        }
         //j'exporte le composant pour pouvoir j'utiliser ailleurs
        export default Apiexo;
