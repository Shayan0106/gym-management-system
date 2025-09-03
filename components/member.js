const auth = firebase.auth();
const db = firebase.firestore();

// Get a reference to the logout button
const logoutBtn = document.getElementById('logout-btn');

// Listen for a change in the user's login state
auth.onAuthStateChanged(user => {
    if (user) {
        // User is signed in.
        const memberId = user.uid;
        fetchMemberBills(memberId);
        fetchNotifications();
    } else {
        // User is signed out.
        // Redirect them back to the login page.
        window.location.href = '../index.html';
    }
});

// Function to fetch and display bills for a specific member
const fetchMemberBills = (memberId) => {
    const billReceipts = document.getElementById('bill-receipts');

    // Query bills where the memberId field matches the current user's ID
    db.collection('bills').where("memberId", "==", memberId).onSnapshot(snapshot => {
        let billsHtml = '<h3>Your Bills</h3>';
        if (snapshot.empty) {
            billsHtml += '<p>No bills to display.</p>';
        } else {
            billsHtml += '<table><thead><tr><th>Amount</th><th>Date</th><th>Status</th></tr></thead><tbody>';
            snapshot.forEach(doc => {
                const bill = doc.data();
                const billDate = bill.date.toDate().toLocaleDateString();
                billsHtml += `
                    <tr>
                        <td>$${bill.amount}</td>
                        <td>${billDate}</td>
                        <td>${bill.status}</td>
                    </tr>
                `;
            });
            billsHtml += '</tbody></table>';
        }
        billReceipts.innerHTML = billsHtml;
    });
};

// Function to fetch and display notifications
const fetchNotifications = () => {
    const notificationsContainer = document.getElementById('notifications');

    // Fetch notifications sorted by date
    db.collection('notifications').orderBy('createdAt', 'desc').onSnapshot(snapshot => {
        let notificationsHtml = '<h3>Notifications</h3>';
        if (snapshot.empty) {
            notificationsHtml += '<p>No new notifications.</p>';
        } else {
            snapshot.forEach(doc => {
                const notification = doc.data();
                const notificationDate = notification.createdAt.toDate().toLocaleDateString();
                notificationsHtml += `
                    <div class="notification-item">
                        <p>${notification.message}</p>
                        <small>Sent on: ${notificationDate}</small>
                    </div>
                `;
            });
        }
        notificationsContainer.innerHTML = notificationsHtml;
    });
};

// Event listener for the logout button
logoutBtn.addEventListener('click', () => {
    auth.signOut().then(() => {
        // Sign-out successful.
        console.log('User logged out.');
        window.location.href = '../index.html';
    }).catch((error) => {
        console.error('Logout failed:', error.message);
    });
});