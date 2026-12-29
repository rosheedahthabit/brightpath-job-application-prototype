# BrightPath Digital job application research prototype

This is a fictional, locally run React prototype for moderated HCI research sessions. It does not represent a real employer and it does not send application answers to a server.

## Requirements

- Node.js 18 or newer
- pnpm (or npm, if installed)

## Install and run

From this folder, install the project dependencies and start the Vite development server:

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173).

If you use npm instead, run `npm install` and then `npm run dev`.

## Participant journey

The home page at `/` shows Participant Instructions. Participants can open the fictional job advertisement and applicant profile, then choose **Start application**. The application has five form sections and a final review. Answers are held in React memory for the current browser session. Refreshing the page clears them.

The fictional writing sample is available from the applicant profile as `Writing_Sample_John_Doe.docx`. Download it, then choose it in the application upload field. The upload is checked locally for DOCX/PDF extension and a 5 MB maximum. No file contents leave the browser.

## Researcher testing area

Open [http://localhost:5173/researcher](http://localhost:5173/researcher) directly. The route is not linked from participant navigation. It provides completion status, section previews, validation-message previews, a journey restart, and a reset that clears all answers in memory.

## Simulated behavior

- Submitting displays the confirmation page in the browser; it does not send or store an application.
- The upload field uses the browser's local file picker. It checks file name extension and size; it does not inspect document contents.
- No interaction logging, analytics, account system, backend, or external data collection is included.
