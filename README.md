# PC Builder Pro

PC Builder Pro is a fullstack web application for configuring custom PC builds with real-time hardware compatibility validation. The system guides the user through a step-by-step component selection process — CPU, Motherboard, RAM, GPU, Storage, Power Supply, and Case — ensuring that every selected component is compatible with the rest of the build before it is added.

The motivation behind this project was practical: building a PC from scratch is exciting, but compatibility errors are extremely common and costly. Buying a motherboard that does not match the CPU socket, or a power supply that cannot handle the total wattage of the system, are mistakes that happen even to experienced builders. PC Builder Pro is designed to make those mistakes impossible.

---

## Screenshots

### Builder Interface & Component Selection

![Builder overview — CPU selection step with neon green dark theme, brand-accented component icons, numbered stepper, and real-time build sidebar](docs/screenshots/builder-overview.png)

### Completed Build & Compatibility Validation

![Completed build — Case selection step showing full component stack, estimated power consumption calculation (275W), recommended PSU rating, and running total](docs/screenshots/completed-build.png)

### Vector PDF Budget Export

![Vector PDF Export — Official component quotation generated natively on the client using jsPDF, showing detailed price breakdown and energy requirements](docs/screenshots/pdf-export.png)


---

## How the Compatibility Engine Works

The core value of this project is not the UI but the server-side filtering logic. Each step in the builder passes query parameters to the API that restrict which products are returned:

**CPU to Motherboard (socket)**

When a CPU is selected, its socket type (for example, LGA1700 or AM4) is stored in the application state. When the user advances to the Motherboard step, the API call automatically includes a `socket` filter. Only motherboards that physically match the selected CPU socket are returned. If the user goes back and changes the CPU to a different socket family, the previously selected motherboard is automatically removed from the build to prevent an incompatible configuration.

**Components to Power Supply (wattage with safety margin)**

As the user selects components, the application accumulates the TDP (Thermal Design Power, measured in watts) of each one. When the user reaches the Power Supply step, the application calculates the recommended minimum capacity by multiplying the total accumulated wattage by 1.2 — a standard 20% safety overhead. The API then only returns power supplies that meet or exceed this calculated threshold. This prevents the common mistake of underspecifying the PSU.

**Motherboard to Case (form factor)**

Motherboards come in different physical sizes: ATX, Micro-ATX, Mini-ITX, among others. PC cases are designed to accommodate specific form factors. When the user selects a motherboard, its form factor is stored, and when the Case step is reached, the API filters cases to only show those that are compatible with the selected motherboard size.

---

## Technical Decisions and Challenges

**PDF Export Architecture**

The initial approach for exporting a build summary was to use `html2canvas` to take a visual snapshot of the interface and convert it to a PDF. This failed because Tailwind CSS v4 uses modern CSS color functions such as `oklch` natively for its color system, and `html2canvas` does not support these functions — causing the export to crash.

The solution was to abandon screenshot-based export and instead implement programmatic PDF generation using `jsPDF` combined with `jspdf-autotable`. This approach draws the document directly from JavaScript data rather than rendering HTML. The result is a vector PDF with selectable text, a clean layout independent of the web application's dark mode, and no dependency on CSS rendering compatibility.

**Mock Data Mode for Development**

The production database connection uses MongoDB Atlas. To avoid depending on external credentials during local development, the server supports a `USE_MOCK=true` environment variable. When enabled, all API routes are served from a local in-memory dataset defined in `mockData.js`, which mirrors the exact structure of the MongoDB documents including all compatibility fields. The switch between mock and production mode requires only a single change in the `.env` file.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | React 19 |
| Styling | Tailwind CSS v4 |
| Build tool | Vite |
| Icon library | react-icons (Tabler Icons set) |
| PDF generation | jsPDF + jspdf-autotable |
| Backend | Node.js + Express |
| Database | MongoDB Atlas + Mongoose |
| ORM / ODM | Mongoose |

---

## Project Structure

```
PC-Builder-Pro/
├── client/                     # React frontend (Vite)
│   ├── src/
│   │   ├── pages/
│   │   │   └── Builder.jsx     # Main builder page — all compatibility logic
│   │   ├── App.jsx             # Root component and navigation
│   │   └── index.css           # Design system (neon green dark theme)
│   └── index.html
└── server/                     # Express API
    ├── models/
    │   └── Product.js          # Mongoose schema (CPU, GPU, RAM, etc.)
    ├── mockData.js             # Local dataset for development without MongoDB
    ├── seedProducts.js         # Script to populate the database
    └── server.js               # API routes and database connection
```

---

## Getting Started

**Prerequisites:** Node.js 18 or higher.

**Install dependencies**

```bash
# Client
cd client && npm install

# Server
cd server && npm install
```

**Run in development (mock mode, no database required)**

Ensure the server `.env` file contains:

```
PORT=5000
USE_MOCK=true
```

Then start both processes:

```bash
# Terminal 1 — API server
cd server && node server.js

# Terminal 2 — Frontend
cd client && npm run dev
```

The application will be available at `http://localhost:5173`.

**Run against MongoDB Atlas**

Update the server `.env` with your Atlas connection string and set `USE_MOCK=false`:

```
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxx.mongodb.net/pc-builder-pro
USE_MOCK=false
```

To populate the database with sample data:

```bash
cd server && node seedProducts.js
```

---

## API Reference

| Method | Endpoint | Query parameters | Description |
|---|---|---|---|
| GET | `/api/products` | `category`, `socket`, `formFactor`, `minWattage` | Returns products matching the given filters |
| GET | `/api/health` | — | Returns API status and current mode (mock or mongodb) |
