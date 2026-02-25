# Cat Habit Tracker 🐱

A simple Node.js Express app to track a cat's pooping, peeing, eating, and sleeping habits with a beautiful Material Design 3 interface.

## Features

- **Event Tracking**: Log and monitor four key cat habits (poop, pee, eat, sleep)
- **Material Design 3 UI**: Modern, accessible interface following Google's design system
- **Mobile-First Design**: Optimized for mobile with responsive layout
- **Timeline View**: Beautiful vertical timeline with emoji-coded events
- **Event Filtering**: Filter events by type to focus on specific habits
- **Simple Data Persistence**: Events stored in local JSON file (`data/db.json`)
- **REST API**: Full REST API for programmatic access

## Project Structure

```
cat-habit-tracker/
│
├─ package.json              # Project metadata & dependencies
├─ app.js                    # Express server entry point
├─ .gitignore               # Git ignore configuration
├─ README.md                # This file
│
├─ routes/
│   └─ events.js            # API route handlers
│
├─ public/
│   ├─ index.html           # Main UI page
│   └─ script.js            # Client-side JavaScript
│
└─ data/
    └─ db.json              # Event database (created at runtime)
```

## Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/cat-habit-tracker.git
   cd cat-habit-tracker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Usage

### Via Web UI

1. Open the app in your browser at `http://localhost:3000`
2. Use the four buttons to log events:
   - **💩 Poop** - Log a pooping event
   - **💛 Pee** - Log a peeing event
   - **🍽️ Eat** - Log a feeding event
   - **😴 Sleep** - Log a sleep event
3. View all events in the timeline below
4. Use the dropdown at the top to filter events by type

### Via REST API

#### Record a Poop Event
```bash
curl -X POST http://localhost:3000/api/poop \
  -H "Content-Type: application/json" \
  -d '{"notes": "healthy"}'
```

#### Record a Pee Event
```bash
curl -X POST http://localhost:3000/api/pee \
  -H "Content-Type: application/json" \
  -d '{"notes": "normal"}'
```

#### Record an Eat Event
```bash
curl -X POST http://localhost:3000/api/eat \
  -H "Content-Type: application/json" \
  -d '{"food": "wet food", "amount": "120g", "notes": "ate well"}'
```

#### Record a Sleep Event
```bash
curl -X POST http://localhost:3000/api/sleep \
  -H "Content-Type: application/json" \
  -d '{"start": "22:00", "end": "06:00", "notes": "good sleep"}'
```

#### Get All Events
```bash
curl http://localhost:3000/api/events
```

#### Get Events with Filters
```bash
# Filter by type
curl "http://localhost:3000/api/events?type=poop"

# Filter by date range
curl "http://localhost:3000/api/events?from=2026-02-01&to=2026-02-28"

# Combine filters
curl "http://localhost:3000/api/events?type=eat&from=2026-02-01&to=2026-02-28"
```

## API Endpoints

### POST /api/poop
Log a poop event

**Request body:**
```json
{
  "notes": "optional notes"
}
```

**Response:**
```json
{
  "message": "Poop event recorded"
}
```

---

### POST /api/pee
Log a pee event

**Request body:**
```json
{
  "notes": "optional notes"
}
```

**Response:**
```json
{
  "message": "Pee event recorded"
}
```

---

### POST /api/eat
Log an eating event

**Request body:**
```json
{
  "food": "food name/type (optional)",
  "amount": "quantity (optional)",
  "notes": "additional notes (optional)"
}
```

**Response:**
```json
{
  "message": "Eat event recorded"
}
```

---

### POST /api/sleep
Log a sleep event

**Request body:**
```json
{
  "start": "start time (optional)",
  "end": "end time (optional)",
  "notes": "additional notes (optional)"
}
```

**Response:**
```json
{
  "message": "Sleep event recorded"
}
```

---

### GET /api/events
Retrieve all logged events with optional filtering

**Query Parameters:**
- `type` - Filter by event type (poop, pee, eat, sleep)
- `from` - Filter events from this date (ISO 8601 format)
- `to` - Filter events until this date (ISO 8601 format)

**Response:**
```json
[
  {
    "type": "poop",
    "timestamp": "2026-02-25T14:30:00.000Z",
    "notes": "healthy"
  },
  {
    "type": "eat",
    "timestamp": "2026-02-25T13:00:00.000Z",
    "food": "wet food",
    "amount": "120g",
    "notes": "ate well"
  }
]
```

---

### Error Handling

All endpoints return proper HTTP status codes:
- `201 Created` - Event successfully recorded
- `200 OK` - Events retrieved successfully
- `404 Not Found` - API endpoint not found
- `500 Internal Server Error` - Server error (check logs)

## Data Storage

Events are stored in `data/db.json` as a JSON array. This file is created automatically on first run.

**Example data/db.json:**
```json
[
  {
    "type": "poop",
    "timestamp": "2026-02-25T14:30:00.000Z",
    "notes": ""
  },
  {
    "type": "eat",
    "timestamp": "2026-02-25T13:00:00.000Z",
    "food": "wet food",
    "amount": "120g",
    "notes": "ate well"
  }
]
```

## Development

### Available Scripts

- `npm start` - Run the server in production mode
- `npm run dev` - Run the server with nodemon for development (auto-reloads on file changes)

### Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Design**: Material Design 3
- **Data**: JSON file storage
- **Dev Tools**: Nodemon (for development)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Configuration

The app runs on port `3000` by default. To use a different port, set the `PORT` environment variable:

```bash
PORT=8080 npm start
```

## Future Enhancements

- Database integration (MongoDB, PostgreSQL)
- User authentication
- Data export/import (CSV, JSON)
- Analytics and insights dashboard
- Photo/video upload support
- Health alerts and notifications
- Multi-cat support

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
PORT=3001 npm start
```

### Dependencies Not Installing
```bash
# Clear npm cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Server Crashes
Check the console output for error messages. Common issues:
- Insufficient disk space for data file
- File permissions on `data/` directory
- Port already in use by another application

## License

MIT License - feel free to use this project for personal or commercial use.

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to your branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Support

For issues, questions, or suggestions, please open an issue on GitHub.

---

**Happy cat tracking! 🐾**
