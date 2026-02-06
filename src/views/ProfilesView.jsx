import { NavLink, Outlet } from "react-router-dom";
import { profiles } from "../profiles";

export default function ProfilesView() {
  const profilesLinks = profiles.map((profile) => {
    return (
      <li key={profile}>
        <NavLink
          to={`/profiles/${profile}`}
          className={({ isActive }) => {
            return isActive ? "active" : "inactive";
          }}
        >
          Profile {profile}
        </NavLink>
      </li>
    );
  });

  return (
    <main
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100vw",
        border: "1px solid red",
      }}
    >
      <div>
        <h1>This is the profiles view.</h1>
        <ul>{profilesLinks}</ul>
      </div>
      <div>
        <Outlet />
      </div>
    </main>
  );
}
