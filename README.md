# NexTour - Premium Travel & Tour Agency

This is a premium, fully client-side Travel & Tour Agency web application. It runs entirely in the browser with **no backend servers or databases required**.

## 🚀 Key Features
- **Serverless & Database-Free:** All operations (managing tours, creating user accounts, booking trips) happen directly in the browser.
- **Persistent Data:** Users, bookings, and custom tours are stored securely on your local computer using the browser's `localStorage`.
- **Prepopulated Content:** Pre-loaded with 5 premium tours of Northern Pakistan destinations (Hunza, Skardu, Fairy Meadows, Naran, Swat).
- **Admin Dashboard:** Log in as an admin to add, edit, and delete tours, view users, and inspect revenue statistics.

---

## 🔑 Admin Credentials
To access the administrator management panel:
- **Email:** `admin123@gmail.com`
- **Password:** `aimen@12345`

---

## 💻 How to Run Locally

1. **Navigate to the Client Directory:**
   Open a terminal/command prompt and enter:
   ```bash
   cd client
   ```

2. **Install Dependencies:**
   Install the Node.js packages (only needed once):
   ```bash
   npm install
   ```

3. **Start the Application:**
   Run the Vite development server:
   ```bash
   npm run dev
   ```

4. **Open in Browser:**
   Visit **[http://localhost:5173/](http://localhost:5173/)** to explore the application!

---

## ☁️ Deployment

Since this app is a purely static frontend site, you can deploy it for free in seconds:
- **Vercel:** Connect your GitHub repository, set the root directory to `client`, and click **Deploy**.
- **Netlify:** Drag and drop the `client/dist` folder (generated after running `npm run build` inside the `client` folder) directly onto the Netlify dashboard.
