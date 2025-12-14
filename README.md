# MediTrust — Landing Page (Demo)

A demo-ready landing page for MediTrust built with React, Vite and Tailwind CSS.

## Features
- Clean, professional landing page
- Centered hero with tagline
- Two call-to-action buttons:
  - Continue as User → `/user`
  - Continue as Professional → `/professional`
- Mobile-friendly and minimal design

## Getting started (Windows PowerShell)

1. Install dependencies:

```powershell
cd meditrust
npm install
```

2. Run the dev server:

```powershell
npm run dev
```

Open the URL shown by Vite (usually http://localhost:5173) and verify:
- Landing page loads with "MediTrust" and tagline
- Buttons navigate to `/user` and `/professional`

User flow:
- Navigate to `/user` and choose Human or Animal healthcare
- For Human: complete basic info, check required consent boxes, add issue description, then submit
- For Animal: provide pet type, pet age, issue, accept consents, then submit

Professional flow:
- Navigate to `/professional` and choose Human or Veterinary professional
- Step 1: complete professional details and credentials
- Step 2: upload credential documents (degree & registration proof) — file upload UI only
- Step 3: click "Verify" to simulate verification (shows "Verification In Progress" then "Credentials Verified")
- The app shows a brief, non-technical trust message about anchoring to blockchain for demo purposes only

Blockchain identity verification (prototype):
- Professionals may verify their identity using a compatible wallet from the Professional page. No transactions are performed — the app only reads a public wallet address after the user grants permission.
- If no wallet is detected, a prompt to install a compatible wallet (e.g., Nautilus) is shown.

Intelligent matching & demo flows:
- `Health Concern Analysis`: shows the user's submitted description and a mock suggested category with a clear "AI-assisted categorization (prototype)" label
- `Recommended Professionals`: ranked mock list of professionals with name, specialization, years of experience, education summary, 5-star rating, and a mock proficiency score
- `Consultation Requests`: professional-facing demo view that shows incoming nearby requests with Accept / Reject actions. Accepting reveals UI-only actions: Start Chat or Schedule Call
- `Interaction Placeholder`: simple chat / call scheduling placeholders marked as prototype-only

Future Scope (informational only):
- Insurance claim verification using blockchain
- Medicine supply chain tracking (fake medicine prevention)
- Government health scheme integration

## Notes
- No backend or authentication included
- No blockchain logic yet — this is the demo front-end only
