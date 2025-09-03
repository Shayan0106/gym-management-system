const db = firebase.firestore();

const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const trainersList = document.getElementById('trainers-list');

// Function to fetch and display all trainers
const fetchTrainers = () => {
    db.collection('trainers').get().then(snapshot => {
        let trainersHtml = '';
        if (snapshot.empty) {
            trainersHtml += '<p>No trainers found.</p>';
        } else {
            snapshot.forEach(doc => {
                const trainer = doc.data();
                trainersHtml += `
                    <div class="trainer-card">
                        <h4>${trainer.name}</h4>
                        <p>${trainer.specialty}</p>
                    </div>
                `;
            });
        }
        trainersList.innerHTML = trainersHtml;
    });
};

// Function to handle the search
const searchTrainers = (searchTerm) => {
    // This query finds trainers whose name starts with the search term
    db.collection('trainers').where('name', '>=', searchTerm).where('name', '<=', searchTerm + '\uf8ff').get().then(snapshot => {
        let trainersHtml = '';
        if (snapshot.empty) {
            trainersHtml += '<p>No trainers found matching your search.</p>';
        } else {
            snapshot.forEach(doc => {
                const trainer = doc.data();
                trainersHtml += `
                    <div class="trainer-card">
                        <h4>${trainer.name}</h4>
                        <p>${trainer.specialty}</p>
                    </div>
                `;
            });
        }
        trainersList.innerHTML = trainersHtml;
    });
};

// Event listener for the search button
searchBtn.addEventListener('click', () => {
    const searchTerm = searchInput.value;
    if (searchTerm) {
        searchTrainers(searchTerm);
    } else {
        fetchTrainers(); // If search is empty, show all
    }
});

// Initial call to display all trainers when the page loads
fetchTrainers();