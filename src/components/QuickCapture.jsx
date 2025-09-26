function QuickCapture({ notes, activeType, setActiveType }) {
  const countNotesByType = (type) =>
    notes.filter((note) => note.type === type).length;

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-3">⚡ Quick Capture</h2>
      <div className="space-y-2">
        {['Fleeting', 'Literature', 'Actionable'].map((type) => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={`w-full py-2 rounded flex justify-between items-center ${
              activeType === type ? 'bg-blue-500 text-white' : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            New {type} Note
            <span className="bg-white text-gray-700 rounded-full px-2 py-0.5 text-xs">{countNotesByType(type)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickCapture;
