// Get a reference to the Firebase Authentication and Firestore services
const auth = firebase.auth();
const db = firebase.firestore();

// Get a reference to the login form and error message element
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');

// Add an event listener to the form for submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginForm['email'].value;
    const password = loginForm['password'].value;

    auth.signInWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            console.log('User logged in:', user.email);
            
            // Check the user's role from Firestore
            db.collection('members').doc(user.uid).get()
                .then((doc) => {
                    if (doc.exists) {
                        const userData = doc.data();
                        if (userData.role === 'admin') {
                            window.location.href = 'components/admin-dashboard.html';
                        } else if (userData.role === 'member') {
                            // We will create this page next
                            window.location.href = 'components/member-dashboard.html'; 
                        } else {
                            // Optional: Redirect to a default user page if needed
                            window.location.href = 'index.html';
                        }
                    } else {
                        // Handle a case where a user exists but has no role in Firestore
                        errorMessage.textContent = 'User profile not found. Please contact support.';
                        errorMessage.style.display = 'block';
                    }
                })
                .catch((error) => {
                    console.error('Error getting user data:', error);
                    errorMessage.textContent = 'Failed to load profile. Please try again.';
                    errorMessage.style.display = 'block';
                });
        })
        .catch((error) => {
            // Handle login errors
            console.error('Login failed:', error.message);
            errorMessage.textContent = 'Login failed. Please check your email and password.';
            errorMessage.style.display = 'block';
        });
});