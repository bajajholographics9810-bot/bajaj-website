# Bajaj Infocom | React frontend

Use Node.js 22.12+ and npm. Run in this folder.

    npm ci
    npm run dev

For hosting, run npm run build and serve the contents of dist over HTTP.
Use npm run preview to test the production build locally.
For XAMPP, copy the contents of dist into a dedicated folder under htdocs and open it through localhost.

- src/Hero.jsx controls the three slides and their editable headings, copy and links.
- public/banners contains the MP4, its poster, transparent illustrations and full banner PNGs.
- src/content.js holds services, work, process, technologies and social profiles.
- src/Contact.jsx retains the email draft behaviour and original navigation destinations.
- No database, API or server is required for the frontend. The form requires a configured email app.
