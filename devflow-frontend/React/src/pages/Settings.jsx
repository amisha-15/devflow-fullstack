
function Settings() {
  const user = JSON.parse(localStorage.getItem('user') || '{}')

  return (
    <section className="settings-page">

      <div className="settings-header">
        <h1>Settings</h1>
        <p>Manage your account and application preferences.</p>
      </div>

      <div className="settings-card">
        <h3>Profile Information</h3>
        <p>Manage your personal account details.</p>

        <div className="settings-form">
          <label>Full Name</label>
          <input
            type="text"
            value={user.name || ''}
            readOnly
          />

          <label>Email Address</label>
          <input
            type="email"
            value={user.email || ''}
            readOnly
          />

          <label>Role</label>
          <input
            type="text"
            value={user.role || ''}
            readOnly
          />
        </div>
      </div>

      <div className="settings-card">
        <h3>Appearance</h3>
        <p>Customize your workspace appearance.</p>

        <div className="settings-option">
          <span>Dark Mode</span>
          <span className="settings-active">Enabled</span>
        </div>
      </div>

      <div className="settings-card">
        <h3>Security</h3>
        <p>Manage your account security.</p>

        <div className="settings-option">
          <span>Password</span>
          <span className="settings-active">Protected</span>
        </div>
      </div>

    </section>
  )
}

export default Settings
