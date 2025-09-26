// src/components/Navigation.jsx
function Navigation() {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h2 className="text-lg font-semibold mb-3">🗂 Navigation</h2>
      <ul className="space-y-3">
        <li>
          <button className="text-gray-700 hover:underline">Notes</button>
        </li>
        <li>
          <button className="text-gray-700 hover:underline">Topics</button>
        </li>
      </ul>
    </div>
  );
}
export default Navigation;
