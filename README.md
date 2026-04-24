# Abun Landing Page (Design Draft)

This workspace contains a modern, sleek landing page draft for **abun.com**, built as a static page using the real on-site copy pulled from https://abun.com/.

## Preview locally

From the workspace root:

```powershell
cd d:\abun_project\landing
python -m http.server 5173
```

Then open:

- http://localhost:5173/

(You can also use VS Code “Live Server” if you prefer.)

## Files

- [landing/index.html](landing/index.html)
- [landing/styles.css](landing/styles.css)
- [landing/script.js](landing/script.js)

## Notes

- Images/icons are currently referenced from `abun.com/wp-content/uploads/...` for speed.
- If you want this to be production-ready, the next step is to download those assets into `landing/assets/` and update the URLs.
