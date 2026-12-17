const list = document.querySelector('#tickets');
const message = document.querySelector('#message');

async function loadTickets() {
  message.textContent = 'Loading requests…';
  list.replaceChildren();

  try {
    const response = await fetch('/api/tickets');
    if (!response.ok) throw new Error(`API returned ${response.status}`);
    const tickets = await response.json();

    message.textContent = tickets.length
      ? `${tickets.length} request(s) found.`
      : 'No requests found.';

    for (const ticket of tickets) {
      const item = document.createElement('li');
      const title = document.createElement('div');
      const meta = document.createElement('div');

      title.className = 'ticket-title';
      title.textContent = ticket.title;
      meta.className = 'ticket-meta';
      meta.textContent = `${ticket.status.replace('_', ' ')} · ${ticket.description}`;

      item.append(title, meta);
      list.append(item);
    }
  } catch {
    message.textContent = 'Unable to load requests. Check the application service.';
  }
}

document.querySelector('#refresh').addEventListener('click', loadTickets);
loadTickets();
