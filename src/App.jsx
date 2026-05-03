import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    async function loadUsers() {
      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomusers",
      );
      const data = await response.json();
      setUsers(data.data.data);
      console.log(data.data.data);
    }

    loadUsers();
  }, []);

  return (
    <div className={"app-container" + (darkMode ? " dark" : "")}>
      <div className="app-header">
        <h1>User Directory</h1>
        <p>Explore our amazing community</p>
        <button
          type="button"
          className={`theme-toggle ${darkMode ? "active" : ""}`}
          onClick={() => setDarkMode((s) => !s)}
          aria-pressed={darkMode}
          title="Toggle dark mode"
        >
          {darkMode ? "☀ Light" : "☾ Dark"}
        </button>
        {/* theme toggle handled above */}
      </div>

      {users.length === 0 ? (
        <div className="loading-container">
          <div>
            <div className="spinner"></div>
            <p>Loading users...</p>
          </div>
        </div>
      ) : (
        <div className="users-grid">
          {users.map((user, index) => {
            return (
              <div className="user-card" key={index}>
                <div className="user-top-row">
                  <div className="user-card-media">
                    <img
                      src={user.picture.large}
                      alt={`${user.name.first} ${user.name.last}`}
                      className="user-card-image"
                    />
                  </div>

                  <div className="user-info-1">
                    <div className="user-name-row">
                      <h2 className="user-name">
                        {user.name.title}. {user.name.first} {user.name.last}{" "}
                        <span
                          className="verified-dot"
                          aria-hidden="true"
                        ></span>
                      </h2>
                    </div>

                    <p className="user-description">
                      {user.location.city}, {user.location.state}
                    </p>

                    <div className="user-footer">
                      <div className="user-stats" aria-label="User stats">
                        <span>👤 {user.dob.age}</span>
                        <span>❤️ {user.gender}</span>
                      </div>

                      <button type="button" className="follow-button">
                        Follow +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="user-card-content">
                  <div className="user-contact">
                    <div className="contact-item">
                      <span className="contact-label">Email</span>
                      <span className="contact-value">{user.email}</span>
                    </div>
                    <div className="contact-item">
                      <span className="contact-label">Phone</span>
                      <span className="contact-value">{user.phone}</span>
                    </div>
                  </div>

                  <div className="user-address">
                    <div className="address-label">Address</div>
                    <p className="address-text">
                      {user.location.street.number} {user.location.street.name}
                      <br />
                      {user.location.city}, {user.location.state}{" "}
                      {user.location.postcode}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default App;
