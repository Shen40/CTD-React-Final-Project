import RunCard from "./RunCard";

export default function RunList({ runs, onDelete, unit }) {
  if (runs.length === 0) return <p> No runs yet!</p>;

  return (
     <div>
      {runs.map(run => (
        <RunCard key={run.id} run={run} onDelete={onDelete} unit={unit} />
      ))}
    </div>
  );
}