import { useEffect } from "react";
import "./AdminCard.css";
import { GETHelperFunction } from "../../util/helperFunctions/GETHelperFunction.js";
import { useState } from "react";

function AdminCard() {
  const [users, setUsers] = useState([]);
  const [usersAccount, setUsersAccount] = useState([]);
  useEffect((req, res) => {
    GETHelperFunction("http://localhost:3000/api/users/").then((data) =>
      setUsers(data),
    );
  }, []);
  useEffect((req, res) => {
    GETHelperFunction("http://localhost:3000/api/users/accounts").then(
      (data) => setUsersAccount(data || []),
    );
  }, []);
  async function handleDelete(accountId) {
    try {
      setUsersAccount((prevAccounts) =>
        prevAccounts.filter((account) => account.id !== accountId),
      );
      const accountIdINT = parseInt(accountId, 10);

      const result = await fetch(
        "http://localhost:3000/api/users/delete-user",
        {
          method: "DELETE",
          headers: { "Content-type": "application/json" },
          body: JSON.stringify({ accountIdINT }),
        },
      );

      if (!result.ok) {
        throw new Error("Greška prilikom brisanja na serveru");
      }

      const data = await result.json();
      console.log("Uspješno obrisano:", data);
    } catch (error) {
      console.error("Greška:", error);
      // Ovdje možete vratiti korisnika u stanje ako brisanje na serveru ne uspije
    }
  }

  return (
    <div id="admin-card-content-container">
      <div id="number-of-users-container">
        <h1>NUMBER OF USERS</h1>
        <h1>{users}</h1>
        <div id="users-fetch-container">
          {usersAccount.map((account) => {
            return (
              <div className="account-container" key={account.id}>
                <h2>{account.username}</h2>
                <h2>{account.password}</h2>
                <button onClick={() => handleDelete(account.id)}>DELETE</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default AdminCard;
