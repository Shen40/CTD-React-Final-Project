import { Link } from "react-router-dom";
export default function Home() {
  return <>
    <h1>Welcome to Run Logger</h1>;
    <p>Start Tracking Your Success</p>
    <Link to="/runs">
        <button>
          Start Here
        </button>
      </Link>
  </>
}