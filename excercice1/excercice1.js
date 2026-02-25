
        const api = 'https://jsonplaceholder.typicode.com/todos';
        const liste = document.getElementById('liste');
        const formulaire = document.getElementById('formulaire');
        const nouveau = document.getElementById('nouveau');

       // 1. Charger les tâches(GET)
        function chargerTaches() {
            fetch(api + '?_limit=10')
                .then(reponse => reponse.json())
                .then(taches => {
                    liste.innerHTML = ''; // Vidage de la liste
                    taches.forEach(tache => afficherTache(tache));
                });
        }

        //Afficher une tâche
        function afficherTache(tache) {
            const li = document.createElement('li');
            
            // Texte de la tâche
            const texte = document.createElement('span');
            texte.textContent = tache.title;
            if (tache.completed) texte.classList.add('completed');

            // Bouton "Terminé"
            const bouton = document.createElement('button');
            bouton.textContent = 'Terminé';
            
            // Action au clic (PUT)
            bouton.onclick = () => {
                fetch(`${api}/${tache.id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ completed: true })
                }).then(() => {
                    texte.classList.add('completed');
                    alert('Tâche terminée');
                });
            };

            li.appendChild(texte);
            li.appendChild(bouton);
            liste.appendChild(li);
        }

        //3. Ajouter une tâche (POST)
        formulaire.addEventListener('submit', (e) => {
            e.preventDefault();
            const titre = nouveau.value;

            fetch(api, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title: titre, completed: false, userId: 1 })
            })
            .then(reponse => reponse.json())
            .then(data => {
                // Ajout direct de la nouvelle tâche sans recharger la page
                afficherTache(data); 
                alert('Tâche ajoutée !');
                nouveau.value = ''; 
            });
        });

        // Lancer le chargement au démarrage
        chargerTaches();
    