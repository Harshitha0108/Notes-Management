const noteForm = document.getElementById('noteForm');
const notesList = document.getElementById('notesList');
const searchInput = document.getElementById('search');

let allNotes = [];

// Load notes
window.onload = fetchNotes;

// Add note
noteForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const content = document.getElementById('content').value;

  await fetch('http://localhost:5000/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, content })
  });

  noteForm.reset();
  fetchNotes();
});

// Fetch notes
async function fetchNotes() {
  const res = await fetch('http://localhost:5000/notes');
  allNotes = await res.json();
  displayNotes(allNotes);
}

// Display notes
function displayNotes(notes) {
  notesList.innerHTML = '';

  notes.forEach(note => {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'note';

    noteDiv.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
      <button onclick="editNote('${note._id}', '${note.title}', '${note.content}')">Edit</button>
      <button onclick="deleteNote('${note._id}')">Delete</button>
    `;

    notesList.appendChild(noteDiv);
  });
}

// 🔍 Search notes
searchInput.addEventListener('input', () => {
  const value = searchInput.value.toLowerCase();

  const filtered = allNotes.filter(note =>
    note.title.toLowerCase().includes(value) ||
    note.content.toLowerCase().includes(value)
  );

  displayNotes(filtered);
});

// ✏️ Edit note
async function editNote(id, oldTitle, oldContent) {
  const newTitle = prompt("Edit title:", oldTitle);
  const newContent = prompt("Edit content:", oldContent);

  if (!newTitle || !newContent) return;

  await fetch(`http://localhost:5000/notes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: newTitle, content: newContent })
  });

  fetchNotes();
}

// Delete note
async function deleteNote(id) {
  await fetch(`http://localhost:5000/notes/${id}`, {
    method: 'DELETE'
  });

  fetchNotes();
}