# GYM Management System

### Project Description
This is a web-based Gym Management System developed to solve the problem of paper-based payment receipts and manual communication in many gyms. The application provides a digital solution for gym owners and members, allowing for digital receipts, automated notifications, and streamlined member management.

### Technologies Used
* **Front-end:** HTML, CSS, JavaScript
* **Back-end:** Firebase (Authentication, Firestore Database)

### Features
This application includes modules for different user roles:
* **Admin:** Login, Add/Update/Delete Members, Create Bills, Assign Fee Packages, Send Notifications.
* **Members:** Login, View Bill Receipts, View Bill Notifications.
* **Public User:** View public details, Search records.

### How to Run the Project
1.  **Clone the Repository:**
    ```bash
    git clone [https://github.com/Shayan0106/gym-management-system.git](https://github.com/Shayan0106/gym-management-system.git)
    ```
2.  **Install Live Server:** If you haven't already, install the "Live Server" extension in Visual Studio Code.
3.  **Open with Live Server:** In VS Code, open the project folder, right-click `index.html`, and select "Open with Live Server" to run the application.

### File Structure
The project is structured in a modular fashion to ensure it is maintainable and scalable.
-   `index.html` (Login Page)
-   `index.css`
-   `index.js` (Login logic)
-   `components/`
    -   `admin-dashboard.html`
    -   `admin.js`
    -   `member-dashboard.html`
    -   `member.js`
    -   `user.html`
    -   `user.js`