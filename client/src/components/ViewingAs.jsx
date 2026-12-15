// CampusKart · supplied in Week 10. A temporary switch: "Viewing as Priya / Store Admin".
// Put <ViewingAs /> in your Navbar. Delete it in Week 11 when real login works.
import { useState } from "react";
import { DEMO_USERS, getViewingAs, setViewingAs } from "../api.js";

export default function ViewingAs() {
  const [userId, setUserId] = useState(getViewingAs());

  function change(event) {
    setViewingAs(event.target.value);
    setUserId(event.target.value);
    window.location.reload(); // reload so every page fetches again as the new user
  }

  return (
    <select className="form-select form-select-sm w-auto" value={userId} onChange={change}>
      {DEMO_USERS.map((user) => (
        <option key={user.id} value={user.id}>
          Viewing as {user.label}
        </option>
      ))}
    </select>
  );
}
