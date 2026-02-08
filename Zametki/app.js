const noteInput = document.getElementById('noteInput');
const addBtn = document.getElementById('addBtn');
const notesList = document.getElementById('notesList');

let notes = JSON.parse(localStorage.getItem('notes')) || [];

function renderNotes() {
    notesList.innerHTML = '';

    notes.forEach((note, index) => {
        const li = document.createElement('li');
        li.className = 'note-item';

        const textDiv = document.createElement('div');
        textDiv.className = 'note-text';
        textDiv.textContent = note.text;

        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.textContent = '×';

        delBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notes.splice(index, 1);
            saveNotes();
        });

        li.appendChild(textDiv);
        li.appendChild(delBtn);
        notesList.appendChild(li);
    });
}



function saveNotes() {
    localStorage.setItem('notes', JSON.stringify(notes));
    renderNotes();
}

addBtn.onclick = () => {
    if (noteInput.value.trim() === '') return;

    notes.push({
        text: noteInput.value
    });

    noteInput.value = '';
    saveNotes();
};

renderNotes();
