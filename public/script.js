/**
 * Cat Habit Tracker - Client-side script
 * Handles API calls and UI interactions for mobile-first timeline view
 */

/**
 * Event type emoji map for timeline dots
 */
const EVENT_EMOJI = {
  poop: '💩',
  pee: '💛',
  eat: '🍽️',
  sleep: '😴'
};

/**
 * Record a new event by calling the appropriate API endpoint
 * @param {string} type - The type of event (poop, pee, eat, sleep)
 */
async function recordEvent(type) {
  try {
    const response = await fetch(`/api/${type}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes: '' })
    });

    if (response.ok) {
      showSnackbar(`${capitalizeFirstLetter(type)} event recorded!`, 'success');
      loadEvents();
    } else {
      showSnackbar('Failed to record event', 'error');
    }
  } catch (err) {
    showSnackbar(`Error: ${err.message}`, 'error');
  }
}

/**
 * Load and display events from the API
 * Optionally filters by type
 */
async function loadEvents() {
  try {
    const filterType = document.getElementById('filterType').value;
    const url = filterType ? `/api/events?type=${filterType}` : '/api/events';
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error('Failed to fetch events');
    }

    const events = await response.json();
    renderTimeline(events);
  } catch (err) {
    showSnackbar(`Error loading events: ${err.message}`, 'error');
  }
}

/**
 * Render events as a vertical timeline with connecting dots
 * @param {Array} events - Array of event objects
 */
function renderTimeline(events) {
  const timelineList = document.getElementById('timelineList');

  if (!events || events.length === 0) {
    timelineList.innerHTML = `
      <div class="empty-state">
        <span class="material-icons">history</span>
        <p class="empty-state-text">No events recorded yet</p>
      </div>
    `;
    return;
  }

  // Sort events by timestamp (newest first)
  const sortedEvents = events.sort((a, b) => 
    new Date(b.timestamp) - new Date(a.timestamp)
  );

  timelineList.innerHTML = sortedEvents.map((event, index) => {
    const date = new Date(event.timestamp);
    const formattedTime = formatDateTime(date);
    const emoji = EVENT_EMOJI[event.type] || '•';

    return `
      <div class="timeline-item">
        <div class="timeline-dot ${event.type}">
          ${emoji}
        </div>
        <div class="timeline-content">
          <div class="timeline-event-type">${event.type}</div>
          <div class="timeline-time">
            <span class="material-icons" style="font-size: 16px;">schedule</span>
            ${formattedTime}
          </div>
          ${renderTimelineDetails(event)}
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Render additional event details based on event type
 * @param {Object} event - The event object
 * @returns {string} HTML string with event details
 */
function renderTimelineDetails(event) {
  let details = '';

  if (event.notes) {
    details += `<div class="timeline-detail-item"><span class="timeline-detail-label">Notes:</span> ${escapeHtml(event.notes)}</div>`;
  }

  if (event.food) {
    details += `<div class="timeline-detail-item"><span class="timeline-detail-label">Food:</span> ${escapeHtml(event.food)}</div>`;
  }

  if (event.amount) {
    details += `<div class="timeline-detail-item"><span class="timeline-detail-label">Amount:</span> ${escapeHtml(event.amount)}</div>`;
  }

  if (event.start) {
    details += `<div class="timeline-detail-item"><span class="timeline-detail-label">Start:</span> ${event.start}</div>`;
  }

  if (event.end) {
    details += `<div class="timeline-detail-item"><span class="timeline-detail-label">End:</span> ${event.end}</div>`;
  }

  return details ? `<div class="timeline-details">${details}</div>` : '';
}

/**
 * Format a date object into a readable string
 * @param {Date} date - The date to format
 * @returns {string} Formatted date and time
 */
function formatDateTime(date) {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const eventDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  let dateStr;
  if (eventDate.getTime() === today.getTime()) {
    dateStr = 'Today';
  } else {
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (eventDate.getTime() === yesterday.getTime()) {
      dateStr = 'Yesterday';
    } else {
      dateStr = date.toLocaleDateString('en-US', { 
        weekday: 'short', 
        month: 'short', 
        day: 'numeric' 
      });
    }
  }

  const timeStr = date.toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true
  });

  return `${dateStr} at ${timeStr}`;
}

/**
 * Show a snackbar message to the user
 * @param {string} text - The message to display
 * @param {string} type - The type of message ('success' or 'error')
 */
function showSnackbar(text, type = 'success') {
  const snackbar = document.getElementById('snackbar');
  snackbar.textContent = text;
  snackbar.className = `snackbar ${type} visible`;

  // Auto-hide after 3 seconds
  setTimeout(() => {
    snackbar.classList.remove('visible');
  }, 3000);
}

/**
 * Capitalize first letter of a string
 * @param {string} str - The string to capitalize
 * @returns {string} Capitalized string
 */
function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Escape HTML special characters to prevent XSS
 * @param {string} text - The text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, char => map[char]);
}

/**
 * Initialize the app
 * Load events when the page is ready
 */
document.addEventListener('DOMContentLoaded', () => {
  loadEvents();

  // Reload events when filter changes
  document.getElementById('filterType').addEventListener('change', loadEvents);
});
