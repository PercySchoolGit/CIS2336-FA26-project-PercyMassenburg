# UH Sugar Land Student Center Web App

A web application for the University of Houston Sugar Land campus student center featuring a homepage, collapsible FAQ, interactive room booking form, AI prompt reference page, and a Node.js/Express backend API.

## Project Description
This application provides a user friendly website for the new student center at the UH Sugar Land campus using HTML, CSS, JavaScript, and Node.js.
- **What the application does:** The code a homepage with a dynamic JavaScript cafeteria menu, embedded campus video, and developer contact details; a 5 item collapsible FAQ page, a 5 room booking form with client side validation connected to a backend API that checks room availability and prevents double bookings and an AI prompts reference page.
- **Challenges & future improvements:** Connecting frontend `fetch()` requests to backend validation routes required aligning relative paths and port handling. Future updates could add more persistent database storage and user authentication.

## Project Structure

CIS2336-FA26-project-PercyMassenburg/
|--backend/
│   |-- app.js
│   |--package.json
│   |--package-lock.json
|-- frontend/
│   |-- booking.html
│   |--faq.html
│   |-- index.html
│   |--reference.html
|-- .gitignore
|__ README.md