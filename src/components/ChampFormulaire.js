function ChampFormulaire({ name, label, value, onChange, error, options }) {
  return (
    <label className="champ">
      <span>{label} :</span>
      {options ? (
        <select name={name} value={value} onChange={onChange}>
          <option value="" />
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : (
        <input name={name} value={value} onChange={onChange} />
      )}
      {error && <small>{error}</small>}
    </label>
  );
}

export default ChampFormulaire;
