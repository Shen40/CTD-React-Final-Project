import { calculatePace } from "./calculations";
import styles from "./RunCard.module.css";

export default function RunCard({ run, onDelete, unit}) {
  return (
    <div className={styles.card}>
      <p className={styles.p}>Date: {run.date}</p>
      <p className={styles.p}>Distance: {run.distance} {unit}</p>
      <p className={styles.p}>Time: {run.time} min</p>
      <p className={styles.p}>Pace: {calculatePace(run.distance, run.time)} min/{unit}</p>
      {run.notes && <p className={styles.p}>Note: {run.notes}</p>}
      <button className={styles.deleteButton} onClick={() => onDelete(run.id)}>Delete</button>
    </div>
  );
}