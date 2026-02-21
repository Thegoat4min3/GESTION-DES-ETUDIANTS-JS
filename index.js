let StudentsList = []

function createPage(){
    const app = document.getElementById('app');

    //  CREATION DES ELEMENTS DE LA PAGE ( Nav - mainContent - footer )

    const nav = document.createElement('nav');
    app.appendChild(nav);

    const mainContent = document.createElement('div' );
    mainContent.className = 'main-content';
    mainContent.innerHTML = ``
    app.appendChild(mainContent);

    const footer = document.createElement('footer' );
    footer.className = '';
    footer.innerHTML = `
        <p>&copy; site developpe par AmineDev </p> 
    `
    app.appendChild(footer);

    //  Element qui sera sur la nav

    const homeLink = document.createElement('a');
    homeLink.className = '';
    homeLink.textContent = ' Acceuil ';
    nav.appendChild(homeLink);

    const studentsLink = document.createElement('a');
    studentsLink.className = '';
    studentsLink.textContent = ' Students ';
    nav.appendChild(studentsLink);

    const addLink = document.createElement('a');
    addLink.className = '';
    addLink.textContent = ' Add Students ';
    nav.appendChild(addLink);

    const statsLink = document.createElement('a');
    statsLink.className = '';
    statsLink.textContent = ' Stats';
    nav.appendChild(statsLink);

//       CREATION DES SECTIONS QUI SERONT SUR MAINCONTENT

    const homesection = document.createElement('div' );
    homesection.className = 'section active';
    homesection.innerHTML = `
        <h2> Bienvenue sur le site entierement fait en JAVASCRIPT DE AMINE </h2>
        <p> Bisou amine vous aime </p>
        <div id="counter" class="counter"></div>
    `;
    mainContent.appendChild(homesection);

    const studentsSection = document.createElement('div');
    studentsSection.className = 'section';
    studentsSection.innerHTML = `
       <h2>Liste des étudiants</h2>
       <div class="students-container"></div>
    `;
    mainContent.appendChild(studentsSection);

    const addSection = document.createElement('div' );
    addSection.className = 'section form input ';
    addSection.innerHTML = `
        <h2>Ajouter un nouvel étudiant</h2>
        <form id="studentForm">
            <input type="text" id="nameInput" placeholder="Nom complet" required>
            <input type="number" id="noteInput" placeholder="Note" required>
            <button type="submit">Enregistrer l'étudiant</button>
        </form>
        
        <div class="section"></div>
    `
    mainContent.appendChild(addSection);

    const statsSection = document.createElement('div' );
    statsSection.className = 'section';
    statsSection.innerHTML = `
        <p> Nombre total d'etudiants : <input type="number" id="StudNumbers"> </p>  <br>
        <p> Moyenne des notes : <input type="number" id="Average"> </p> <br>
        <p> Pourcentage des admis : <input type="number" id="Pourcentage"> </p>
        
    `
    mainContent.appendChild(statsSection);


//     GESTION DES EVENEMEMTS

    homeLink.addEventListener('click', function(){
        showSection(homesection);
    })


    studentsLink.addEventListener('click', function(){
        showSection(studentsSection);
        fetchStudents()
    })

    addLink.addEventListener('click', function(){
        showSection(addSection);

    })

    statsLink.addEventListener('click', function(){
        showSection(statsSection);
    })


}




// Ensemble des fonctions qui seront utilise

function showSection(section){
    document.querySelectorAll('.section').forEach(sec => {
        sec.classList.remove('active');

    });
    section.classList.add('active');
}


async function fetchStudents(){
   /* const dataContainer = document.querySelector('.students-container');
    dataContainer.innerHTML = '';

    const loadingElement = document.createElement('h2');
    loadingElement.className = 'loading';
    loadingElement.textContent = 'Loading...';
    dataContainer.append(loadingElement);

    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const students = await response.json();

        setTimeout( () => {
            dataContainer.innerHTML = '';
            students.forEach(student => {
                const card = document.createElement('div');
                card.className = 'card';

                card.innerHTML = `
                <h3>${student.name}</h3>
                <p><strong>Email:</strong> ${student.email}</p>
                <p><strong>Ville:</strong> ${student.address.city}</p>
            `;

                dataContainer.appendChild(card);
            })
        } , 2000)
    }catch(e){
        dataContainer.innerHTML=''
        dataContainer.innerHTML=' FAILED TO FETCH DATA'
    }

*/

    const dataContainer = document.querySelector('.students-container');
    dataContainer.innerHTML = '';

    StudentsList.forEach(student => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <h3><strong> Nom : </strong> ${student.nom}</h3>
            <p><strong> Note : </strong> ${student.note}</p>
        `
        dataContainer.appendChild(card);
    })
}



function addStudents(){

    const form = document.getElementById('studentForm');
    const message = document.querySelector('.section.form.input');


    form.addEventListener('submit', (e) => {
        e.preventDefault();


        const newStudent = {
            nom : document.getElementById('nameInput').value,
            note : document.getElementById('noteInput').value,
        }

        StudentsList.push(newStudent);
        calculateStats()

        form.reset()
        fetchStudents()


        const msg = document.createElement('p');
        msg.className = 'card';
        msg.textContent = 'Étudiant ajouté avec succès';
        message.appendChild(msg);


        setTimeout(() => {
            msg.remove();
        }, 3000);
    })
}


function calculateStats(){

    let sum = 0;
    StudentsList.forEach(student => {
        sum = sum + Number(student.note);
    })

    document.getElementById('StudNumbers').value = StudentsList.length;
    document.getElementById('Average').value = ( sum / StudentsList.length ).toFixed(2);

    const newList = StudentsList.filter(student => {
        return Number(student.note) >= 10
    })

    document.getElementById('Pourcentage').value = (( newList .length / StudentsList.length ) * 100 ).toFixed(2);


}

createPage();
addStudents()
