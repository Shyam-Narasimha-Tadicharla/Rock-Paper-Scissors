# Rock Paper Scissors — Browser Game

A browser-based Rock Paper Scissors game where you play against the computer. The computer makes a random choice each round, and the result — win, lose, or draw — is displayed instantly along with a running scoreboard.

🔗 **Live Demo**: [Play it here](https://shyam-narasimha-tadicharla.github.io/rock-paper-scissors/)

## Preview

![Rock Paper Scissors Preview](./image.png)

## Features

🤜 **Player vs Computer**
- Player selects Rock, Paper, or Scissors by clicking a button
- Computer generates a random choice each round

⚡ **Instant Result Display**
- Shows both the player's and computer's choices after each round
- Declares Win, Lose, or Draw with a clear message

📊 **Live Scoreboard**
- Tracks Player wins, Computer wins, and Draws across rounds
- Score persists until the page is refreshed or reset

🔄 **Reset Option**
- Clears the score and starts fresh

## Tech Stack

- **HTML5** — Layout and button structure
- **CSS3** — Styling, hover states, and result colour feedback
- **JavaScript (Vanilla)** — Random computer choice, result logic, score tracking

## Getting Started

### Option 1 — Play Live
Visit: [Link](https://shyam-narasimha-tadicharla.github.io/rock-paper-scissors/)

### Option 2 — Run Locally

1. Clone the repository
```bash
git clone https://github.com/your-username/rock-paper-scissors.git
cd rock-paper-scissors
```

2. Open in your browser
```bash
start index.html       # Windows
open index.html        # macOS
xdg-open index.html    # Linux
```

No setup or dependencies required.

## Project Structure

```
rock-paper-scissors/
├── index.html      # Game layout and buttons
├── style.css       # Styling, result feedback colours
├── script.js       # Game logic — random choice, result, score
└── README.md
```

## How It Works

On each button click:

1. The player's choice is captured from the button clicked
2. The computer's choice is generated using `Math.random()` mapped to one of three options
3. Both choices are compared using the standard Rock-Paper-Scissors rules
4. The result (Win / Lose / Draw) is displayed and the scoreboard is updated

**Winning rules:**
- Rock beats Scissors
- Scissors beats Paper
- Paper beats Rock

## What I Learned

- Generating random outcomes with `Math.random()` in JavaScript
- Writing conditional logic to compare multiple possible outcomes
- Tracking and displaying a running score with DOM manipulation
- Giving visual feedback through CSS class toggling on results

## Author

**Shyam**
- GitHub: [GitHub](https://github.com/Shyam-Narasimha-Tadicharla)
- LinkedIn: [LinkedIn](https://www.linkedin.com/in/shyam-narasimha-tadicharla-750b6727a/)

---
⭐ If this was useful for learning JS game logic, give it a star!
