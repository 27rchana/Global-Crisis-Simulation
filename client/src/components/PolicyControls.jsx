const policyConfig = {
  pandemic: [
    ["lockdown", "Lockdown strictness"],
    ["vaccination", "Vaccination rate"],
    ["travelBan", "Travel ban"],
    ["healthcareBudget", "Healthcare budget"]
  ],
  climate: [
    ["carbonTax", "Carbon tax"],
    ["renewableInvestment", "Renewable investment"],
    ["industrialRestrictions", "Industrial restrictions"]
  ],
  economic: [
    ["interestRate", "Interest rate"],
    ["taxCuts", "Tax cuts"],
    ["stimulusSpending", "Stimulus spending"]
  ],
  conflict: [
    ["defenseBudget", "Defense budget"],
    ["diplomacyEffort", "Diplomacy effort"],
    ["tradeSanctions", "Trade sanctions"]
  ]
};

const PolicyControls = ({ crisisType, policies, onChange }) => {
  const config = policyConfig[crisisType] || [];

  return (
    <div className="policy-list">
      {config.map(([key, label]) => (
        <div className="policy-item" key={key}>
          <div className="policy-item__header">
            <label htmlFor={key}>{label}</label>
            <span>{policies[key] ?? 50}</span>
          </div>
          <input
            id={key}
            type="range"
            min="0"
            max="100"
            value={policies[key] ?? 50}
            onChange={(event) => onChange((prev) => ({ ...prev, [key]: Number(event.target.value) }))}
          />
        </div>
      ))}
    </div>
  );
};

export default PolicyControls;
