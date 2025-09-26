import { useState } from 'react';

function Notes({ notes, setNotes, activeType, setActiveType }) {
  const [newNoteContent, setNewNoteContent] = useState('');

  const handleAddNote = () => {
    if (!activeType || !newNoteContent.trim()) return;

    const newNote = {
      type: activeType,
      label: activeType,
      date: new Date().toLocaleString(),
      content: newNoteContent,
      tagColor: getTagColor(activeType),
    };
    setNotes([newNote, ...notes]);
    setNewNoteContent('');
  };

  function getTagColor(type) {
    switch (type) {
      case 'Fleeting':
        return 'bg-green-100 text-green-800';
      case 'Literature':
        return 'bg-blue-100 text-blue-800';
      case 'Actionable':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  const filteredNotes = activeType
    ? notes.filter((note) => note.type === activeType)
    : notes;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 flex items-center justify-between">
        <span className="flex items-center gap-3">📝 Notes</span>
        <span className="flex items-center space-x-4 cursor-pointer text-gray-400 ml-auto text-lg">
          <span title="Filter">⚙️</span>
          <span title="Sort">↕️</span>
          <span title="Search">🔍</span>
        </span>
      </h2>

      <div className="mb-6">
        {activeType && (
          <>
            <textarea
              rows={4}
              className="w-full p-2 border rounded"
              placeholder={`Write a new ${activeType} note...`}
              value={newNoteContent}
              onChange={(e) => setNewNoteContent(e.target.value)}
            />
            <button
              onClick={handleAddNote}
              className="mt-2 bg-green-600 text-white rounded px-4 py-2 hover:bg-green-700"
            >
              Add Note
            </button>
            <button
              onClick={() => setActiveType(null)}
              className="mt-2 ml-2 bg-gray-400 text-white rounded px-4 py-2 hover:bg-gray-500"
            >
              Cancel
            </button>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredNotes.map((note, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow p-4 space-y-3">
            <div className="text-gray-700 text-sm">{note.content}</div>
            <div className="flex space-x-2 items-center">
              <span className={`rounded px-2 py-1 text-xs ${note.tagColor}`}>
                {note.label}
              </span>
            </div>
            <div className="text-xs text-gray-500">{note.date}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notes;
