# Udemy Transcript Grab

## What it does

Copies the transcript sidebar block from a Udemy course page to the clipboard with a single click. The copied text can then be pasted into an AI assistant (e.g. ChatGPT, Claude) to generate a summary or notes from the lecture.

Targets the element `#ct-sidebar-scroll-container` — the scrollable sidebar that contains the course transcript.

## How to install

1. Open `chrome://extensions/`
2. Enable **Developer mode** (toggle in the top right)
3. Click **Load unpacked**
4. Select the project root folder (the one containing `manifest.json`)

The extension icon will appear in the toolbar. Click it on any Udemy course page to copy the transcript.

## Configuration

All settings are at the top of `background.js`:

| Variable | Default | Description |
|---|---|---|
| `TOAST_DURATION` | `3000` | How long (ms) the notification toast stays visible |
| `URLS` | `['udemy.com', 'www.udemy.com']` | Allowed hostnames. Both variants are kept because the tab URL may be captured before the redirect from `udemy.com` to `www.udemy.com` completes |
| `COLORS.success` | `#289c53` | Toast background color on success |
| `COLORS.destructive` | `#dc2626` | Toast background color on error |
