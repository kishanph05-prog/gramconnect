# GramConnect – Digital Complaint Portal for Gram Panchayat

![Status](https://img.shields.io/badge/Status-Active-14532d?style=flat-square)
![Frontend](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JavaScript-1e3a8a?style=flat-square)
![Governance](https://img.shields.io/badge/Domain-Rural%20e--Governance-d97706?style=flat-square)

**GramConnect** is a responsive, citizen-friendly web application designed to digitize and streamline village-level grievance redressal at the Gram Panchayat level. It connects rural citizens, Gram Panchayat officials, and administrators on a single transparent platform—eliminating paperwork delays and enabling real-time tracking from complaint registration to verified resolution.

---

## Problem Statement
In many rural areas, citizens still rely on manual paper applications and repeated physical visits to Gram Panchayat offices to report basic civic issues such as drinking water leakages, damaged roads, clogged drainage, or non-functional streetlights. Lack of acknowledgement receipts, unclear departmental accountability, and zero visibility into resolution timelines often delay redressal.

**GramConnect** solves this by providing an accessible, bilingual digital portal with unique tracking IDs, photographic evidence uploads, role-based official dashboards, and citizen satisfaction verification.

---

## Key Features

### 1. Citizen Portal
* **5-Level Cascading Location Selection:** Dependent dropdowns for **State → District → Taluk / Block → Gram Panchayat → Village** (preloaded with Karnataka administrative hierarchy).
* **Easy Grievance Registration:** Supports 12 civic categories, priority levels (`Low`, `Medium`, `High`, `Emergency`), landmark tagging, image uploads, supporting document attachments, and optional anonymous reporting.
* **Duplicate Complaint Detection:** Automatically alerts citizens if an active complaint already exists in the same village and category.
* **Printable Acknowledgement Slip:** Generates a unique Complaint ID (e.g., `GC-2026-1001`) with a printable/PDF acknowledgement receipt.
* **5-Stage Visual Progress Timeline:** Real-time tracking across *Complaint Submitted → Under Review → Assigned to Official → Work in Progress → Resolved* (plus rejection reason handling).
* **Resolution Verification & Feedback:** Citizens can rate resolved work (1–5 stars), submit feedback, or reopen complaints if the issue remains unresolved.

### 2. Panchayat Official & Admin Dashboard
* **Role-Based Access Control (RBAC):** Separate permissions for **Citizens**, **Gram Panchayat Officials** (scoped to their Gram Panchayat), and **Super Administrators** (system-wide control).
* **Grievance Management:** Search by Complaint ID, filter by district/GP/category/priority/status, assign responsible departments, set expected resolution dates, add official remarks, and upload resolution proof photos.
* **Emergency Escalation:** Highlights `Emergency` priority tickets for immediate intervention.
* **Analytics & Reports:** Visual category-wise and village-wise complaint distribution charts, plus one-click **CSV (Excel)** and **Print/PDF** report exports.
* **Master Data Control (Super Admin):** Add new villages to the location hierarchy, publish public Gram Sabha notices, and monitor registered users.

### 3. Accessibility & Localization
* **Bilingual Interface:** Instant toggle between **English** and **Kannada (`ಕನ್ನಡ`)**.
* **Accessibility Mode:** One-click large-text (`A+`) toggle and high-contrast government-service UI.
* **In-App Notification Center:** Live alerts for registrations, status changes, and official announcements.

---

## User Roles & Demo Credentials

Click **Login** on the top navigation bar and use the **1-Click Demo Role Access** buttons, or sign in with the credentials below:

| Role | Mobile Number | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Citizen** | `9876543210` | `password123` | Submit complaints, track tickets, rate/reopen resolved issues |
| **GP Official (PDO)** | `9000000002` | `password123` | Manage & resolve complaints within Sadalga Gram Panchayat |
| **Super Administrator** | `9000000001` | `password123` | Full access: all GPs, analytics, locations, notices & users |

* **Demo Mobile OTP:** `4589`

---

## Project Structure

```text
gramconnect/
├── index.html   # Semantic HTML5 layout, citizen/admin views, timeline & modals
├── style.css    # Responsive CSS3 styling (white, deep green & navy blue theme)
├── script.js    # State management, 5-level location engine, RBAC & analytics
└── README.md    # Project documentation
```

---

## Getting Started

### Run Locally
1. Clone this repository:
   ```bash
   git clone [https://github.com/YOUR_USERNAME/gramconnect.git](https://github.com/YOUR_USERNAME/gramconnect.git)
   ```
2. Navigate into the project directory:
   ```bash
   cd gramconnect
   ```
3. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari). No external build tools or server setup are required for the prototype.

### Live Hosting via GitHub Pages
1. Push the project files to a public GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose the `main` branch and `/ (root)` folder, then click **Save**.

---

## Tech Stack
* **Frontend:** HTML5, CSS3 (Grid & Flexbox), Vanilla JavaScript (ES6+)
* **Data Persistence:** Browser `localStorage` with automatic client-side image compression
* **Design System:** Clean white surface with Deep Green (`#14532d`) and Navy Blue (`#1e3a8a`) government-portal accents

---

## Future Enhancements
* Integration with a **PostgreSQL / Supabase** backend and cloud object storage for multi-device synchronization.
* Automated **SMS & WhatsApp** status notifications via government gateway APIs.
* **GPS / Map Pinning** for exact rural street and pipeline coordinate capture.
