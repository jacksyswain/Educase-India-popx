export default function Account() {
  const user = JSON.parse(localStorage.getItem("popxUser"));

  return (
    <div style={{ height: "100%" }}>
      {/* Header */}
      <div className="account-header">
        <h1 style={{ margin: 0 }}>Account Settings</h1>
      </div>

      {/* Content */}
      <div className="account-content">
        <div style={{ display: "flex", gap: 16 }}>
          {/* Avatar */}
          <div style={{ position: "relative" }}>
            <img
              src="https://i.pravatar.cc/100"
              alt="profile"
              style={{ width: 64, height: 64, borderRadius: "50%" }}
            />

            {/* Camera icon */}
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: 22,
                height: 22,
                borderRadius: "50%",
                background: "#6c2cff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                fontSize: 12,
              }}
            >
              📷
            </div>
          </div>

          {/* User Info */}
          <div>
            <strong>{user?.name}</strong>
            <p>{user?.email}</p>
          </div>
        </div>

        <p style={{ marginTop: 16 }}>
          Lorem ipsum dolor sit amet, consectetur sadipscing elitr, sed diam
          nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat,
          sed diam.
        </p>

        <hr style={{ borderStyle: "dashed", marginTop: 24 }} />
      </div>
    </div>
  );
}
