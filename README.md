# Atlas Knowledge Map

This project is an interactive knowledge map web application that visualizes relationships between meta-themes, claims, objects, quotes, and more, using D3.js and data-driven design.

## Features
- Interactive graph visualization of knowledge structures
- Dynamic loading of data from CSV and JSON files
- Synthesis and recommendation engine for exploring connections
- Example and evidence panels for claims and objects
- Responsive UI with map and synthesis modes

## Project Structure

```
/atlas_split_files
├── app.js              # Main application logic (D3, data loading, UI)
├── index.html          # Main HTML file
├── styles.css          # App styles
```

## How to Run
1. Place all files in a web server directory (local or remote).
2. Open `index.html` in a browser (use a local server for best results, e.g. `python -m http.server`).
3. Interact with the map, explore claims, objects, and syntheses.

## Dependencies
- [D3.js](https://d3js.org/) (loaded via CDN in `index.html`)

## Customization
- Edit CSV/JSON files in `/data` to update the map content.
- Adjust styles in `styles.css` for appearance tweaks.
- Extend or modify logic in `app.js` for new features.