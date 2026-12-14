# Brand Core Field Manual

The Black Flag Advisors Brand Core Clarity Assessment, as a single web page you can host anywhere.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole quiz. No build step, no server. |
| `sheet-sync.gs` | Optional Google Apps Script that copies answers into a Google Sheet. |

## Host it on S3 (via your GitHub repo)

1. Create a folder in the advisors repo, for example `brand-core/`, and put `index.html` in it.
2. Push. Your existing GitHub-to-S3 publish puts it at `https://www.blackflagadvisors.com/brand-core/`.
3. That's it. The page loads its fonts from Google Fonts; everything else is inside the file.

## How answers are saved

- **Autosave in the browser.** Every keystroke saves to that browser's local storage. Close the tab, come back, it's all there. The status light in the top bar shows "Saved".
- **One file per client.** Use **+ New client** and the client picker in the top bar.
- **Backups.** Data > Download backup (.json) saves one client's file. Data > Restore from backup loads it back, on any computer.
- **For the copy tool.** Data > Download answers as Markdown gives you a clean `.md` of the Brand Core plus every answer, ready to load into the copy tool or a Claude Project.
- **Print / PDF.** The Summary page has a print button that strips the navigation.

Local storage is per browser and per device. If you walk a client through it on a call, run it on your machine. If the client fills it in themselves, ask them to download the backup and send it to you, or turn on Sheet sync.

## Optional: Google Sheet sync

Copies each client into one row of a Google Sheet (Brand Core boxes, scores and the full answer set as JSON), updated a few seconds after every change.

1. Create a new Google Sheet, for example "Brand Core Responses".
2. Extensions > Apps Script. Delete the starter code and paste in `sheet-sync.gs`. Save.
3. Deploy > New deployment > type **Web app**. Execute as **Me**. Who has access **Anyone**. Deploy and approve the permissions.
4. Copy the web app URL (ends in `/exec`).
5. In the quiz: Data > Google Sheet sync settings > paste the URL > Save.

The URL is stored only in the browser where you paste it, so it never appears in the page code on S3. Anyone who had the URL could post rows to your Sheet, so don't share it. If you ever need to, redeploy the script to get a new URL.

The page can send to the Sheet but can't read back from it (a limit of Apps Script web apps without extra setup). The Sheet is your copy and your reporting view; restore a client into the quiz from the JSON backup.

## Facilitator mode

The toggle in the top bar shows the "Listen for" notes on every part. Leave it off when sharing your screen with a client. The Scorecard page is for you.

## Changing the look

Brand colors and fonts are CSS variables at the top of `index.html` (`--charcoal`, `--gunmetal`, `--olive`, `--tan`, `--purple`). Swap in the official hex values if they differ.
