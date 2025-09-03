const auth = firebase.auth();
const db = firebase.firestore();

const addMemberForm = document.getElementById('add-member-form');
const createBillForm = document.getElementById('create-bill-form');
const membersList = document.getElementById('members-list');
const billMemberSelect = document.getElementById('billMemberSelect');
const logoutBtn = document.getElementById('logout-btn');

// Modal Elements
const editModal = document.getElementById('edit-modal');
const editForm = document.getElementById('edit-form');
const editNameInput = document.getElementById('edit-name');
const editEmailInput = document.getElementById('edit-email');
const editMemberIdInput = document.getElementById('edit-member-id');
const cancelButton = document.getElementById('cancel-btn');

// Function to fetch and display members in real-time
const fetchMembers = () => {
    db.collection('members').onSnapshot(snapshot => {
        let membersHtml = '';
        snapshot.forEach(doc => {
            const member = doc.data();
            const memberId = doc.id;
            membersHtml += `
                <tr>
                    <td>${member.name}</td>
                    <td>${member.email}</td>
                    <td>
                        <button class="update-btn" data-id="${memberId}">Update</button>
                        <button class="delete-btn" data-id="${memberId}">Delete</button>
                    </td>
                </tr>
            `;
        });
        membersList.innerHTML = membersHtml;
    });
};

// Function to populate the member dropdown for billing (now also in real-time)
const populateMemberDropdown = () => {
    db.collection('members').onSnapshot(snapshot => {
        let optionsHtml = '';
        snapshot.forEach(doc => {
            const member = doc.data();
            optionsHtml += `<option value="${doc.id}">${member.name} (${member.email})</option>`;
        });
        billMemberSelect.innerHTML = optionsHtml;
    });
};

// Event listener for adding a new member
addMemberForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = addMemberForm['memberName'].value;
    const email = addMemberForm['memberEmail'].value;
    const password = addMemberForm['memberPassword'].value;

    auth.createUserWithEmailAndPassword(email, password)
        .then((userCredential) => {
            const user = userCredential.user;
            console.log('New user created:', user.email);

            return db.collection('members').doc(user.uid).set({
                name: name,
                email: email,
                role: 'member',
                createdAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        })
        .then(() => {
            console.log('Member data saved to Firestore.');
            alert('New member added successfully!');
            addMemberForm.reset();
        })
        .catch((error) => {
            console.error('Error adding member:', error.message);
            alert('Failed to add member: ' + error.message);
        });
});

// Event listener for deleting or opening the update modal
membersList.addEventListener('click', (e) => {
    const id = e.target.dataset.id;
    if (e.target.classList.contains('delete-btn')) {
        if (confirm('Are you sure you want to delete this member?')) {
            db.collection('members').doc(id).delete()
                .then(() => {
                    console.log('Member successfully deleted!');
                })
                .catch(error => {
                    console.error('Error deleting member:', error);
                });
        }
    } else if (e.target.classList.contains('update-btn')) {
        // Open the modal and populate data
        db.collection('members').doc(id).get().then(doc => {
            if (doc.exists) {
                const member = doc.data();
                editNameInput.value = member.name;
                editEmailInput.value = member.email;
                editMemberIdInput.value = doc.id;
                editModal.style.display = 'flex';
            }
        });
    }
});

// Event listener for updating member details from the modal
editForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const memberId = editMemberIdInput.value;
    const newName = editNameInput.value;
    const newEmail = editEmailInput.value;

    db.collection('members').doc(memberId).update({
        name: newName,
        email: newEmail
    })
    .then(() => {
        console.log("Member successfully updated!");
        editModal.style.display = 'none'; // Close the modal
        alert('Member updated successfully!');
    })
    .catch((error) => {
        console.error("Error updating member:", error);
        alert('Failed to update member: ' + error.message);
    });
});

// Event listener to close the modal
cancelButton.addEventListener('click', () => {
    editModal.style.display = 'none';
});

// Event listener for creating a new bill
createBillForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const memberId = billMemberSelect.value;
    const feeAmount = createBillForm['feePackageSelect'].value;

    db.collection('bills').add({
        memberId: memberId,
        amount: parseFloat(feeAmount),
        date: firebase.firestore.FieldValue.serverTimestamp(),
        status: 'unpaid'
    })
    .then(() => {
        alert('Bill created successfully!');
        createBillForm.reset();
    })
    .catch(error => {
        console.error('Error creating bill:', error);
    });
});

// Event listener for the logout button
logoutBtn.addEventListener('click', () => {
    auth.signOut().then(() => {
        console.log('Admin logged out.');
        window.location.href = '../index.html';
    }).catch((error) => {
        console.error('Logout failed:', error.message);
    });
});

// Initial calls to populate the page
fetchMembers();
populateMemberDropdown();