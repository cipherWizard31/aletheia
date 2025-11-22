# Bible Topic Explorer

A lightweight web application for browsing Bible verses by topic.  
Each verse is stored once with multiple tags, enabling fast filtering, cross-topic links, and clean data management. The app focuses on clarity, speed, and a distraction-free reading experience.

---

## Features

- **Topic Browser** – Automatically generates topics from verse tags.
- **Verse Filtering** – Instantly view verses related to any theme.
- **Cross-Topic Linking** – Verses with multiple tags appear in multiple categories.
- **Search** – Find verses by keyword, reference, or theme.
- **Favorites** – Save verses locally using `localStorage`.
- **Daily Topic (Optional)** – Get a random topic for daily encouragement.
- **Simple Data Layer** – A single array of verse objects with tags.

---

## Data Structure

```js
{
  id: 1,
  reference: "Ephesians 4:32",
  text: "Be kind to one another...",
  tags: ["forgiveness", "kindness", "relationships"]
}
