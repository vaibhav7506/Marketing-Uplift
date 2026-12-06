const BudgetSlider = ({ label, value, onChange, color }) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between mb-2">
        <label className="text-slate-300 font-semibold">{label}</label>
        <span className="text-blue-400 font-mono">${value.toLocaleString()}</span>
      </div>
      <input
        type="range"
        min="0"
        max="500000"
        step="5000"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className={`w-full h-2 rounded-lg appearance-none cursor-pointer bg-slate-700 accent-${color}-500`}
      />
    </div>
  );
};

export default BudgetSlider;