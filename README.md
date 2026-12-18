# Faculty Academic Profile Website

Responsive bilingual (Thai / English) academic profile and publication website built with **React 19**, **Vite 6**, **Tailwind CSS v4**, and **Google Sheets live data sync**.

## Key Features

- **Bilingual Support (TH / EN)**: Seamless switching between Thai and English across all sections, metadata, and page titles.
- **No-Code Content Updates via Google Sheets**: Fetches 7 structured Google Sheets tabs in parallel (`Promise.allSettled`) as RFC-4180 CSV with `localStorage` caching and static fallback (`src/data/facultyData.js`) so faculty can update profile, research, publications, and speaking records without touching code.
- **Interactive Publications & Citation Tools**: Yearly publication bar chart with click-to-filter, search/type filtering (Journal / Conference), detail modals, and one-click APA / Full Citation & auto-generated BibTeX copy.
- **Google Drive Photo Normalization**: Automatically converts Google Drive share links into direct display thumbnails.

## Tech Stack

- **Frontend**: React 19, Vite 6, Tailwind CSS v4, Lucide React
- **Data Layer**: Google Sheets CSV endpoint (`src/services/googleSheets.js`), `localStorage` cache + static JS fallback
- **Deployment**: Ready for Vercel (`vercel.json`)

## Running Locally

```bash
npm install
npm run dev
```

See [GOOGLE_SHEETS_GUIDE.md](./GOOGLE_SHEETS_GUIDE.md) for instructions on updating content via Google Sheets.
