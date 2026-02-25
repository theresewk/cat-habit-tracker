const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const dbPath = path.join(__dirname, '..', 'data', 'db.json');

// Helper to read events
function readEvents() {
  try {
    const data = fs.readFileSync(dbPath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper to write events
function writeEvents(events) {
  try {
    fs.writeFileSync(dbPath, JSON.stringify(events, null, 2));
  } catch (err) {
    console.error('Error writing to database:', err);
    throw err;
  }
}

// POST endpoints for each habit
router.post('/poop', (req, res) => {
  try {
    const { notes } = req.body;
    const events = readEvents();
    events.push({ type: 'poop', timestamp: new Date().toISOString(), notes: notes || '' });
    writeEvents(events);
    res.status(201).json({ message: 'Poop event recorded' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record poop event' });
  }
});

router.post('/pee', (req, res) => {
  try {
    const { notes } = req.body;
    const events = readEvents();
    events.push({ type: 'pee', timestamp: new Date().toISOString(), notes: notes || '' });
    writeEvents(events);
    res.status(201).json({ message: 'Pee event recorded' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record pee event' });
  }
});

router.post('/eat', (req, res) => {
  try {
    const { food, amount, notes } = req.body;
    const events = readEvents();
    events.push({
      type: 'eat',
      timestamp: new Date().toISOString(),
      food: food || '',
      amount: amount || '',
      notes: notes || '',
    });
    writeEvents(events);
    res.status(201).json({ message: 'Eat event recorded' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record eat event' });
  }
});

router.post('/sleep', (req, res) => {
  try {
    const { start, end, notes } = req.body;
    const events = readEvents();
    events.push({
      type: 'sleep',
      timestamp: new Date().toISOString(),
      start: start || '',
      end: end || '',
      notes: notes || '',
    });
    writeEvents(events);
    res.status(201).json({ message: 'Sleep event recorded' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to record sleep event' });
  }
});

// GET all events (optional filters)
router.get('/events', (req, res) => {
  try {
    const { type, from, to } = req.query;
    let events = readEvents();

    if (type) {
      events = events.filter(e => e.type === type);
    }
    if (from) {
      events = events.filter(e => new Date(e.timestamp) >= new Date(from));
    }
    if (to) {
      events = events.filter(e => new Date(e.timestamp) <= new Date(to));
    }

    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve events' });
  }
});

module.exports = router;