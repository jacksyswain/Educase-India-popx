export default function InputField({ label, type = "text", placeholder, onChange }) {
  return (
    <div style={{ marginTop: 16 }}>
      <label style={{ color: "#6c2cff", fontSize: 13 }}>{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        onChange={onChange}
        style={{
          width: "100%",
          padding: 12,
          marginTop: 6,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}
