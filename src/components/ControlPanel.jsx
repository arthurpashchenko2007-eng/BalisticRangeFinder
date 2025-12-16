const ControlPanel = ({ 
  mode, 
  setMode, 
  gridDistance, 
  setGridDistance, 
  distance 
}) => {
  const buttons = [
    { id: 'startGrid', label: 'defines start of solo grid', color: '#00ffaaff' },
    { id: 'endGrid', label: 'defines end of solo grid', color: '#ff4d00ff' },
    { id: 'startTank', label: 'your tank', color: '#86b6feff' },
    { id: 'endTank', label: "enemy's tank", color: '#ed6b6bff' }
  ];

  return (
    <div className="flex gap-10 items-center mt-5">
      <label htmlFor="gridDistanceInput">Відстань сітки (метри):</label>
      <input
        type="number"
        id="gridDistanceInput"
        value={gridDistance}
        onChange={(e) => setGridDistance(parseFloat(e.target.value) || 100)}
        step="1"
        min="1"
        className="border px-2 py-1"
        title="Фактична відстань в метрах між двома точками сітки."
      />

      {buttons.map(btn => (
        <button
          key={btn.id}
          onClick={() => setMode(btn.id)}
          className="px-4 py-2 border rounded"
          style={{ background: mode === btn.id ? btn.color : '' }}
        >
          {btn.label}
        </button>
      ))}

      <p>
        distance: <span className="font-bold">{distance.toFixed(1)}</span> meters.
      </p>
    </div>
  );
};

export default ControlPanel;
