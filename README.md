# NextGen HRMS — Training Module (Frontend)
**Government of Tripura | React + Vite**

## Tech Stack
| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Axios | REST API calls |
| Plain CSS | Styling |

## Two User Profiles
| Profile | Login ID | Password | Access |
|---------|----------|----------|--------|
| Employee (User) | TR-030316 | hrms@123 | Upload own certificate, view own records |
| Admin (Officer) | ADMIN-001 | hrms@123 | View ALL employees, check all certificates |

## Project Structure
```
src/
├── api/trainingAPI.js          ← All REST API calls (connect backend here)
├── context/AuthContext.jsx     ← Login state & role management
├── pages/
│   ├── LoginPage.jsx           ← Role-based login screen
│   └── OfficerDashboard.jsx    ← Admin dashboard
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── TrainingForm.jsx        ← Employee form with validation
│   ├── JsonPreview.jsx         ← Live JSON preview panel
│   ├── RecordsSection.jsx      ← Employee records view
│   ├── FAQSection.jsx
│   └── Toast.jsx
├── App.jsx                     ← Routes USER → Employee Portal, ADMIN → Dashboard
├── main.jsx
└── index.css
```

## Run Locally
```bash
npm install
npm run dev
# Opens at http://localhost:5173
```
Make sure Spring Boot backend is running on port 8080.

## Connect to Production Backend
Open `src/api/trainingAPI.js` and update:
```js
const BASE_URL = import.meta.env.VITE_API_URL || '/api'
```
In Vercel dashboard → Settings → Environment Variables, add:
```
VITE_API_URL = https://your-app.onrender.com/api
```

## API Endpoints Used
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/certificates/save | Submit training record + file |
| GET | /api/certificates/employee/{id} | Get records by employee ID |
| GET | /api/certificates/all | Get ALL records (Admin) |
| GET | /api/certificates/employees | Get ALL employees (Admin) |
| GET | /api/certificates/download/{id} | Download certificate file |

## Demo Credentials
| Role | ID | Password |
|------|----|----------|
| Employee | TR-030316 | hrms@123 |
| Employee | TR-064617 | hrms@123 |
| Employee | TR-074163 | hrms@123 |
| Admin | ADMIN-001 | hrms@123 |
| Admin | ADMIN-002 | hrms@123 |
