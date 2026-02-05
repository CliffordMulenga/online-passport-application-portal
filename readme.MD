# Passport Portal (MVP)

Online passport application portal for Zambia. This is a lightweight MVP with a PHP (XAMPP) backend and a React frontend.

## Screenshots
![Homepage](readme-images/homepage.png)
![Login](readme-images/login.png)
![Applicant Dashboard](readme-images/Applicant-Dashboard.png)
![Application Flow](readme-images/Application-flow.png)
![Application Tracking](readme-images/Application-tracking.png)
![Admin Dashboard](readme-images/Admin-dashboard.png)
![Admin Application View](readme-images/Admin-Application-view.png)


## Prerequisites
- XAMPP (Apache + MySQL) or equivalent PHP/MySQL stack
- Node.js 18+ and npm

## Project Structure
- `backend/` PHP API, SQL schema, and uploads
- `frontend/` React app

## Setup
1) Start Apache and MySQL in XAMPP.
2) Create the database and tables:
   - Import `backend/passport_portal.sql` into MySQL (phpMyAdmin is fine).
3) Install frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

## Run
1) Ensure the project lives under XAMPP web root:
   - Example: `C:\xampp\htdocs\mrJonas`
2) Start the frontend dev server:
   ```bash
   cd frontend
   npm run dev
   ```
3) Backend runs automatically through Apache:
   - Base URL: `http://localhost/mrJonas/backend/public/index.php`

## Key Endpoints
- Auth:
  - `POST ?action=register`
  - `POST ?action=login`
  - `POST ?action=request_reset` (MVP reset token, no email)
  - `POST ?action=reset_password`
  - `POST ?action=change_password`
- Applications:
  - `POST ?action=submit`
  - `POST ?action=upload`
  - `GET ?action=status`
  - `GET ?action=admin_list`
  - `POST ?action=admin_update`

## MVP Notes
- Password reset is token-based and returns a token in JSON (no email delivery yet).
- File uploads are stored in `backend/uploads/`.
- JWT secret is in `backend/utils/jwt.php`. Change it before any production use.
- Frontend currently expects the backend at:
  `http://localhost/mrJonas/backend/public/index.php`

## Login Default
- Admin: username (adminsys@example.com) : password (adminsys@example.com)
- Applicant: username (Applicant2@example.com) : password (Applicant2@example.com)

## Create First Admin User
Use the register endpoint to create the user, then promote them in SQL.

1) Register (curl):
```bash
curl -X POST "http://localhost/mrJonas/backend/public/index.php/auth?action=register" ^
  -H "Content-Type: application/json" ^
  -d "{\"full_name\":\"Admin\",\"email\":\"admin@example.com\",\"password\":\"AdminPass123!\"}"
```

2) Promote to admin (SQL):
```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

## Troubleshooting
- If you see 404s, verify the project is inside `htdocs` and Apache is running.
- If API calls fail, confirm MySQL is running and the database was imported.
