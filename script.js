(function() {
    const STORAGE_KEY = 'guestbook_entries';

    const getElement = (id) => document.getElementById(id);

    const getNameInput = () => getElement('nameInput');
    const getLearnInput = () => getElement('learnInput');
    const getGuestList = () => getElement('guest-list');

    function loadEntries() {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
            const entries = JSON.parse(savedData);
            entries.forEach(entry => renderEntry(entry.name, entry.learn));
        }
    }

    function renderEntry(name, learn) {
        const li = document.createElement('li');
        li.className = 'guest-entry';
        li.innerHTML = `<div class="guest-info"><strong>${escapeHtml(name)}</strong><span>Learned: ${escapeHtml(learn)}</span></div>`;
        getGuestList().appendChild(li);
    }

    function saveToStorage(name, learn) {
        const entries = getStoredEntries();
        entries.push({ name, learn });
        localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    }

    function getStoredEntries() {
        const savedData = localStorage.getItem(STORAGE_KEY);
        return savedData ? JSON.parse(savedData) : [];
    }

    function validate(name, learn) {
        return name.trim() !== '' && learn.trim() !== '';
    }

    function clearInputs() {
        getNameInput().value = '';
        getLearnInput().value = '';
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function handleAddEntry() {
        const name = getNameInput().value;
        const learn = getLearnInput().value;

        if (!validate(name, learn)) {
            alert("Please fill in both fields!");
            return;
        }

        renderEntry(name, learn);
        saveToStorage(name, learn);
        clearInputs();
    }

    function init() {
        getElement('signBtn').addEventListener('click', handleAddEntry);
        loadEntries();
    }

    document.addEventListener('DOMContentLoaded', init);
})();
