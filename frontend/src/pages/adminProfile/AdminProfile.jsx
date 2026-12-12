import { useEffect, useState } from "react";
import "./AdminProfile.css";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";
import POSTHelperFunction from "../../util/helperFunctions/POSTHelperFunction.js";

function AdminProfile() {
  const localStorageInfo = localStorage.getItem("user");
  const cleanlocalStorageInfo = JSON.parse(localStorageInfo) || {};

  const [users, setUsers] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [userStates, setUserStates] = useState({});
  const [adminStates, setAdminStates] = useState({});

  useEffect(() => {
    GETHelperFunction("http://localhost:3000/api/users/accounts")
      .then((data = []) => {
        setUsers(data);
        // Inicijaliziraj početno stanje za svakog korisnika (npr. njihova trenutna uloga)
        const initialStates = {};
        data.forEach((u) => {
          initialStates[u.id] = u.role || "user";
        });
        setUserStates(initialStates);
      });
  }, []);

  useEffect(() => {
    GETHelperFunction("http://localhost:3000/api/users/admin-accounts")
      .then((data = []) => {
        setAdmins(data);
        // Inicijaliziraj početno stanje za svakog korisnika (npr. njihova trenutna uloga)
        const initialStates = {};
        data.forEach((admin) => {
          initialStates[admin.id] = admin.role || "user";
        });
        setAdminStates(initialStates);
      });
  }, []);

  const handleChangeUser = (userId, event) => {
    const newVal = event.target.value;
    setUserStates((prev) => ({
      ...prev,
      [userId]: newVal,
    }));
  };
  const handleChangeAdmin = (adminId, event) => {
    const newVal = event.target.value;
    setAdminStates((prev) => ({
      ...prev,
      [adminId]: newVal,
    }));
  };

  const handleApplyUser = async (userId, event) => {
    event.preventDefault();
    console.log(`User ID ${userId} New Role:`, userStates[userId]);
    const data = await POSTHelperFunction(
      "http://localhost:3000/api/users/role-switch",
      { userId, userState: userStates[userId] },
    );
    console.log(data);
  };
  const handleApplyAdmin = (adminId, event) => {
    event.preventDefault();
    console.log(`User ID ${adminId} New Role:`, userStates[adminId]);
    // Ovdje pošalji podatke na backend
  };

  return (
    <div id="admin-profile-page">
      <div id="admin-profile-info">
        <h1>USER: {cleanlocalStorageInfo.username}</h1>
        <h1>ROLE: {cleanlocalStorageInfo.role}</h1>
      </div>
      <h1>CHANGE ROLES TO YOUR USERS</h1>
      <div id="admin-roles-interface">
        {admins.map((admin) => {
          return (
            <div className="user-container" key={admin.id}>
              <h1>ADMIN: {admin.username}</h1>
              <form onSubmit={(e) => handleApplyUser(admin.id, e)}>
                <select
                  value={adminStates[admin.id] || "admin"}
                  onChange={(e) => handleChangeAdmin(admin.id, e)}
                >
                  <option value="user">USER</option>
                  <option value="admin">ADMIN</option>
                  <option value="head admin">HEAD ADMIN</option>
                  <option value="moderator">MODERATOR</option>
                </select>
                <button type="submit">APPLY</button>
              </form>
            </div>
          );
        })}
        {users.map((user) => {
          return (
            <div className="user-container" key={user.id}>
              <h1>USER: {user.username}</h1>
              <form onSubmit={(e) => handleApplyUser(user.id, e)}>
                <select
                  value={userStates[user.id] || "user"}
                  onChange={(e) => handleChangeUser(user.id, e)}
                >
                  <option value="user">USER</option>
                  <option value="admin">ADMIN</option>
                  <option value="head admin">HEAD ADMIN</option>
                  <option value="moderator">MODERATOR</option>
                </select>
                <button type="submit">APPLY</button>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AdminProfile;
