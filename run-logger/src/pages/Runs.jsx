import { useState, useEffect, useCallback } from "react";
import RunForm from "../features/runs/RunForm";
import RunList from "../features/runs/RunList";

export default function Runs() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);
  const[unit, setUnit] = useState("mi");

  const KM_TO_MI = 0.621371;
  const MI_TO_KM = 1.60934;
  
  // Load from localStorage
  useEffect(() => {
    try {
      const storedRuns = JSON.parse(localStorage.getItem("runs")) || [];
      const storedUnit = localStorage.getItem("unit") || "mi";
      setRuns(storedRuns);
      setUnit(storedUnit);
    } catch (error) {
      console.error("Failed to load runs:", error);
      setRuns([]);
    } finally {
      setLoading(false); 
    }
  }, []);

  // Save to localStorage whenever runs change
  useEffect(() => {
    localStorage.setItem("runs", JSON.stringify(runs));
  }, [runs]);

  useEffect(() => {
    localStorage.setItem("unit", unit);
  }, [unit]);

 const addRun = useCallback((run) => {
    setRuns(prev => [...prev, run]);
  }, []);

  const deleteRun = useCallback((id) => {
    setRuns(prev => prev.filter(run => run.id !== id));
  }, []);

  //swap to mi to km vice verse
  const toggleUnit = () => {
    setRuns((prevRuns) =>
      prevRuns.map((run) => ({
        ...run,
        distance:
          unit === "km"
            ? (run.distance * KM_TO_MI).toFixed(2) 
            : (run.distance * MI_TO_KM).toFixed(2), 
      }))
    );
    setUnit((prev) => (prev === "km" ? "mi" : "km"));
  };

  if (loading) return <p>Loading your runs...</p>; 

  return (
    <div>
      <h1>Your Runs</h1>
       <button onClick={toggleUnit}>
        Switch to {unit === "km" ? "Miles" : "Kilometers"}
      </button>
      <RunForm onAddRun={addRun} unit = {unit}/>
      <RunList runs={runs} onDelete={deleteRun} unit={unit}/>
    </div>
  );
}
