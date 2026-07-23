// ----- Load projects dynamically from MongoDB via our API -----
async function loadProjects() {
  const container = document.getElementById('projects-list');
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error('Request failed');
    const projects = await res.json();

    if (projects.length === 0) {
      container.innerHTML = '<p class="loading">No projects yet — add some to your MongoDB collection!</p>';
      return;
    }

    container.innerHTML = projects.map(renderProjectCard).join('');
  } catch (err) {
    container.innerHTML = '<p class="error">Could not load projects. Is the server running and connected to MongoDB?</p>';
    console.error(err);
  }
}

function renderProjectCard(project) {
  const tags = (project.techStack || [])
    .map(tech => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
    .join('');

  const links = [
    project.link ? `<a href="${escapeAttr(project.link)}" target="_blank" rel="noopener">Live Demo</a>` : '',
    project.github ? `<a href="${escapeAttr(project.github)}" target="_blank" rel="noopener">GitHub</a>` : ''
  ].join('');

  return `
    <div class="project-card">
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.description)}</p>
      <div class="tech-stack">${tags}</div>
      ${links}
    </div>
  `;
}

// Basic escaping to avoid rendering raw HTML from the database
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;');
}

// ----- Contact form submission -----
document.getElementById('contact-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const status = document.getElementById('form-status');
  const payload = {
    name: document.getElementById('name').value,
    email: document.getElementById('email').value,
    message: document.getElementById('message').value
  };

  status.textContent = 'Sending...';

  try {
    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    if (res.ok) {
      status.textContent = data.message || 'Message sent!';
      document.getElementById('contact-form').reset();
    } else {
      status.textContent = data.error || 'Something went wrong.';
    }
  } catch (err) {
    status.textContent = 'Could not reach the server.';
  }
});

loadProjects();
