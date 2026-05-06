# Al-Shifa Hijama & Holistic Clinic Website

A full-stack, professional Hijama (cupping therapy) booking and wellness website. Built with a modern clinical aesthetic using React (Vite) and Tailwind CSS, backed by an Express/Node.js server with Nodemailer email service integration.

---

## 🌟 Features

### **Frontend (Vite + React + Tailwind CSS)**
- **Modern & Trustworthy Design**: Sleek clinical Royal Blue and Teal aesthetic designed to appeal to clients.
- **Fully Responsive**: Perfectly optimized for both desktop and mobile platforms with specialized touch-friendly elements.
- **Pre-fill Service Integration**: Selecting a service on the home cards scrolls and automatically pre-fills the booking form.
- **Interactive Form Validation**: Client-side validation for dates, phone numbers, names, and custom messages.
- **Smart WhatsApp Fallback**: If the server is offline or fails, or if the client desires instant booking, they can seamlessly confirm their session with pre-filled details via a custom WhatsApp Link.
- **Smooth Navigation**: Custom smooth scrolling with offset compensations for the sticky navbar.

### **Backend (Express + Nodemailer)**
- **Express Server**: Highly optimized Node.js server with clean routing and JSON-body parsing.
- **Nodemailer Integration**: Automatically dispatches a beautifully stylized, responsive HTML and plain-text email to the clinic owner detailing the appointment request.
- **Fail-safe Logging**: If email environment variables are not yet configured, booking requests are logged safely to the console so the system remains fully functional for testing.
- **Render Ready**: Includes a `/health` verification endpoint for instant deployment tracking on Render.

---

## 📂 Project Structure

```text
├── src/
│   ├── components/
│   │   ├── Navbar.tsx             # Interactive header with responsive navigation
│   │   ├── Hero.tsx               # Beautiful hero split-layout with direct CTA
│   │   ├── Services.tsx           # Interactive cards showcasing various treatments
│   │   ├── About.tsx              # Detailed hygiene standards and clinical assessment
│   │   ├── ReservationForm.tsx    # Appointment booking form with validation and loading state
│   │   ├── Contact.tsx            # Contact cards and working hours
│   │   └── Footer.tsx             # Quick links and professional medical disclaimer
│   ├── utils/
│   │   └── cn.ts                  # Class merge utility
│   ├── App.tsx                    # React application entry point & state binder
│   ├── index.css                  # Tailwind styles and smooth-scroll layers
│   └── main.tsx                   # Vite react bundle mount
├── server.js                      # Node.js + Express + Nodemailer server API
├── index.html                     # HTML root page with custom metadata & typography
├── package.json                   # Project scripts and dependencies
├── tsconfig.json                  # TypeScript compiler settings
└── README.md                      # Complete guides and documentation (this file)
```

---

## 🚀 How to Run Locally

### **1. Run the Frontend**

First, open a terminal in the project's root folder and install dependencies:
```bash
npm install
```

Start the Vite development server:
```bash
npm run dev
```
The frontend will open at `http://localhost:5173`.

### **2. Run the Backend**

Configure your local environment variables. Create a `.env` file in the project's root:
```env
PORT=5000
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-gmail-app-password
```
> **Note on `EMAIL_PASS`**: To send emails using Gmail, you must generate a Google **App Password**. Learn how to generate one [here](https://support.google.com/accounts/answer/185833).

Start the Node.js server locally:
```bash
node server.js
```
The backend server will run at `http://localhost:5000`. 
- Visit `http://localhost:5000/health` to confirm the server status is healthy.
- Update your `.env` or set `VITE_API_URL` to `http://localhost:5000` to connect the frontend to your local server.

---

## 📦 Deployment Steps

### **1. Backend (Deploying to Render)**
1. Sign up/Log in to [Render](https://render.com/).
2. Click **New +** and select **Web Service**.
3. Connect your GitHub repository containing this codebase.
4. Set the following configurations:
   - **Name**: `alshifa-hijama-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Go to the **Environment** tab in your Render dashboard and add:
   - `EMAIL_USER`: `your-email@gmail.com`
   - `EMAIL_PASS`: `your-gmail-app-password` (16-character Google App Password)
6. Click **Deploy Web Service**. Copy the generated URL (e.g., `https://alshifa-hijama-backend.onrender.com`).

### **2. Frontend (Deploying to Vercel)**
1. Sign up/Log in to [Vercel](https://vercel.com/).
2. Click **Add New** -> **Project** and select your GitHub repository.
3. In the **Environment Variables** section, add:
   - **Key**: `VITE_API_URL`
   - **Value**: `https://alshifa-hijama-backend.onrender.com` *(Use the Render URL you copied above)*
4. Click **Deploy**. Vercel will automatically build the React bundle and deploy your premium clinic website.

---

## 🔒 Security & Sanitation Safeguards

1. **Input Cleansing**: The server validates body parameters to prevent blank or malicious payload submissions.
2. **CORS Control**: Access is restricted or authorized selectively so only valid domains can interact with the reservation route.
3. **Environment Isolation**: Never push `.env` files with secure Gmail app passwords to GitHub. Use hosting provider environments (Vercel/Render) to load them securely.
4. **Clinical Sterile Standards**: Every piece of equipment is single-use and disposable, matching actual healthcare regulations.
