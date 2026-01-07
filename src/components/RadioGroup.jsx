export default function RadioGroup({ onChange }) {
  return (
    <div style={{ marginTop: 16 }}>
      <p>Are you an Agency?*</p>
      <label>
        <input
          type="radio"
          name="agency"
          defaultChecked
          onChange={() => onChange("Yes")}
        />{" "}
        Yes
      </label>
      <label style={{ marginLeft: 16 }}>
        <input
          type="radio"
          name="agency"
          onChange={() => onChange("No")}
        />{" "}
        No
      </label>
    </div>
  );
}
