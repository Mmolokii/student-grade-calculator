# Student Grade Calculator

A vanilla JavaScript web app for tracking student scores and grades. Built as part of the Month 1 JavaScript fundamentals curriculum.

## Features

- Add students with a name and score (0–100)
- Automatic grade assignment (A–F)
- Class statistics: total students, average, highest, and lowest scores
- Filter the student list by grade
- Input validation with error messages
- Keyboard-friendly (Enter key submits the form)
- Fully responsive layout

## Grade Scale

| Grade | Score Range |
|-------|-------------|
| A     | 90 – 100    |
| B     | 80 – 89     |
| C     | 70 – 79     |
| D     | 60 – 69     |
| F     | 0 – 59      |

## Project Structure

```
grade-calculator/
├── index.html
├── style.css
└── app.js
```

## Concepts Practised

- **Objects** — each student stored as `{ id, name, score, grade }`
- **Arrays** — `students[]` as the single source of truth
- **`.map()`** — extracting scores for stats calculations
- **`.filter()`** — filtering the list by grade
- **`.reduce()`** — summing scores to calculate the average
- **DOM manipulation** — dynamically rendering table rows, toggling classes
- **Validation** — checking inputs before updating state
- **Event listeners** — `click`, `keydown`, `change`

## How to Run

No dependencies or build steps needed. Just open `index.html` in your browser.

## Known Limitations

- Adding a new student while a grade filter is active requires switching back to "All Grades" to see them
- No persistent storage — data resets on page refresh

## Built With

- HTML5
- CSS3 (Flexbox, Grid, custom properties)
- Vanilla JavaScript (ES6+)