import { useParams } from "react-router-dom";
import { profiles } from "../profiles";

export default function ProfileView(props) {
  const params = useParams();

  return (
    <main>
      <h1>Profile view.</h1>
      <h2>
        {profiles.includes(Number(params.profileId))
          ? `Profile #${params.profileId}`
          : `Oops! Profile not found.`}
      </h2>
    </main>
  );
}
