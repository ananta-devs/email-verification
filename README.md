# Email Verification System

This project provides a simple email verification system with a React frontend and a Node.js/Express backend.

## Features

-   **Send Verification Emails:** Users can enter their email address to receive a unique verification link.
-   **Email Verification:** Users can click on the verification link to confirm their email address.
-   **Frontend Interface:** A user-friendly React application for interacting with the verification system.
-   **Backend API:** A Node.js/Express server to handle email sending and verification logic.

## Technologies Used

-   **Frontend:**
    -   React
-   **Backend:**
    -   Node.js
    -   Express.js
    -   Nodemailer (for sending emails)

## Setup and Installation

Follow these steps to get the project up and running on your local machine.

### Prerequisites

-   Node.js (LTS version recommended)
-   npm (comes with Node.js)

### 1. Clone the Repository (if applicable)

If you haven't already, clone the project repository:

```bash
git clone https://github.com/ananta-devs/email-verification.git
cd email-verification
```

### 2. Install Dependencies

Navigate to the project root directory and install the necessary Node.js packages for both the frontend and backend:

```bash
npm install
```

### 3. Configure Email Service

The backend uses Nodemailer to send emails. You need to configure your email service credentials in `server/index.js`.

Open `server/index.js` and update the `transporter` object with your email service details. For example, using Gmail:

```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail', // e.g., 'gmail', 'outlook', or your SMTP details
  auth: {
    user: 'your_email@example.com', // Your email address
    pass: 'your_email_password',   // Your email password or app-specific password
  },
});
```

**Note:** If you are using Gmail, you might need to enable "Less secure app access" or generate an App Password if you have 2-Factor Authentication enabled.

### 4. Run the Backend Server

In the project root directory, start the backend server:

```bash
node server/index.js
```

The server will typically run on `http://localhost:5000`.

### 5. Run the Frontend Application

In a separate terminal, from the project root directory, start the React development server:

```bash
npm start
```

This will open the application in your browser, usually at `http://localhost:3000`.

## Usage

1.  **Enter Email:** On the frontend, enter an email address into the input field.
2.  **Send Verification:** Click the "Send Verification Email" button.
3.  **Check Inbox:** An email with a verification link will be sent to the provided address.
4.  **Verify Email:** Click the link in the email to verify the address. The frontend will display a success or failure message.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open-source and available under the [MIT License](LICENSE).