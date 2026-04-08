# Finlogger

Finlogger is a small **personal expense tracker**: a React web app backed by **Node.js**, **Express**, and **MongoDB**. You pick a month, see spending versus a fixed monthly income, browse expenses by line item, view a **category breakdown** (share of spending per category), and **add**, **edit**, or **delete** expenses. The UI talks to a REST API; data is stored in MongoDB, not in static JSON files.

---

## What it does

- **Overview**: Month selector, “Add expense”, and three cards—total expenses for that month, monthly income (configured in the frontend), and balance (income minus expenses).
- **Expense summary**: Table of categories with each category’s percentage of that month’s spending.
- **Expense details**: Table of line items (date, description, amount) with edit and delete actions.
- **Feedback**: Toast notifications for API success and failure (loads, create, update, delete).

---

## How it is built

### Architecture

| Layer | Role |
|--------|------|
| **Frontend** (`finlogger/`) | Single-page React app. Fetches categories and month-scoped expenses, submits mutations over HTTP. |
| **Backend** (`backend/`) | Express server on port **3001**, JSON body parsing, CORS enabled for the dev UI. |
| **Database** | MongoDB via **Mongoose**: `Expense` and `ExpenseCategory` collections (see `backend/models/`). |

### Frontend stack

- **React** (Create React App / `react-scripts`)
- **React Bootstrap** and **Bootstrap** for layout, modals, tables, and toasts
- **Context API** (`AppContext`) for shared state: selected month, form draft, expense list, categories, and API orchestration
- **`fetch`** in `finlogger/src/services/expenseApi.js` for all API calls

### Backend stack

- **Express** router mounted at `/expenses`
- **Mongoose** models and controllers for CRUD and aggregations (month filters, category rollups)

### API (base URL)

Default frontend base: `http://localhost:3001`. Override with **`REACT_APP_API_URL`** in `finlogger` (no trailing slash).

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/expenses/categories` | List category names |
| `GET` | `/expenses/summary?userId=&month=YYYY-MM` | Per-category percentages for the month |
| `GET` | `/expenses?userId=&month=YYYY-MM` | Expenses for the month plus `totalExpenses` |
| `POST` | `/expenses` | Create expense (`user_id`, `description`, `amount`, `date`, `categoryName`) |
| `PUT` | `/expenses/:id` | Update expense |
| `DELETE` | `/expenses/:id` | Delete expense |

The UI filters the list by month on the client as well; the API supports `month` and `userId` query parameters so the server can return only relevant rows.

### User and income

`finlogger/src/data/data.js` holds a static **`user`** object: `userid` (sent to the API as `userId` / `user_id`) and `income` (shown on the overview). There is no auth layer yet; `userid` is a simple string tag for multi-tenant data if you add more users later.

---

## Repository layout

```
finlogger-react-app/
├── README.md                 ← this file
├── backend/                  ← Express + Mongoose API
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   └── models/
└── finlogger/                ← React app (CRA)
    ├── public/
    └── src/
        ├── context/          ← App state + toasts
        ├── components/
        ├── services/         ← expenseApi.js
        ├── data/             ← user profile stub
        └── utils/            ← dates, validation, analytics helpers
```

---

## How to run it locally

### Prerequisites

- **Node.js** and **npm** (LTS recommended)
- A **MongoDB** instance (Atlas or local) and a connection string

### 1. Backend

```bash
cd backend
npm install
```

Set your MongoDB URI in `backend/server.js` (`mongoose.connect(...)`), then:

```bash
node server.js
```

The API listens on **http://localhost:3001**.

Seed or ensure **expense categories** in MongoDB match the names your UI/API use (`categoryName` must exist in `expense_categories`).

### 2. Frontend

```bash
cd finlogger
npm install
npm start
```

CRA usually serves on **http://localhost:3000**. If the API is not on `localhost:3001`, create `finlogger/.env`:

```env
REACT_APP_API_URL=http://localhost:3001
```

### 3. Production build (frontend only)

```bash
cd finlogger
npm run build
```

Serve the `build/` folder behind any static host; point **`REACT_APP_API_URL`** at your deployed API at build time.

---

## Where Finlogger fits

- **Personal budgeting**: Track discretionary spending by category month over month.
- **Learning**: Example of a **React + REST + MongoDB** split; clear place to add auth (JWT, sessions), multi-user accounts, or CSV export.
- **Small teams or households**: With a shared `user_id` convention or future login, you could scope data per profile.

It is **not** a replacement for accounting, tax, or investment tooling; it focuses on **simple expense logging and monthly views**.

---

## Possible next steps

- Replace static `user` with sign-in and per-user `user_id`.
- Add environment-based config for MongoDB (`process.env.MONGODB_URI`) instead of hard-coding in `server.js`.
- Use `GET /expenses/summary` on the frontend if you want the summary table to mirror the server aggregation exactly.
- Add tests (API integration tests, React component tests) and CI.

---

## License

See package metadata in `backend/package.json` and `finlogger/package.json` if you add a project-wide license file later.
