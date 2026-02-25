
        
        const selectRaces = document.getElementById('listeRaces');
        const inputRecherche = document.getElementById('recherche');
        const galerie = document.getElementById('galerie');

        // Charger la liste des races (GET)
        fetch('https://dog.ceo/api/breeds/list/all')
            .then(reponse => reponse.json())
            .then(donnees => {
               
                for (let race in donnees.message) {
                    let option = document.createElement('option');
                    option.value = race;
                    option.textContent = race;
                    selectRaces.appendChild(option);
                }
            });

        //Charger les images quand une race est sélectionnée (GET)
        selectRaces.addEventListener('change', function() {
            let raceChoisie = this.value;
            galerie.innerHTML = ''; // Vidage de la galerie

            if (raceChoisie) {
                fetch(`https://dog.ceo/api/breed/${raceChoisie}/images`)
                    .then(reponse => reponse.json())
                    .then(donnees => {
                        donnees.message.forEach(urlImage => {
                            let img = document.createElement('img');
                            img.src = urlImage;
                            galerie.appendChild(img);
                        });
                    });
            }
        });

        //Filtrer la liste déroulante
        inputRecherche.addEventListener('input', function() {
            let texte = this.value.toLowerCase();
            let options = selectRaces.getElementsByTagName('option');

            for (let i = 0; i < options.length; i++) {
                let race = options[i].textContent.toLowerCase();
                if (race.includes(texte)) {
                    options[i].style.display = '';
                } else {
                    options[i].style.display = 'none';
                }
            }
        });
   