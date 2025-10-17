import { useState, useEffect, useCallback } from "react";
import RunForm from "../features/runs/RunForm";
import RunList from "../features/runs/RunList";

export default function Runs() {
  const [runs, setRuns] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Load from localStorage
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("runs")) || [];
      setRuns(stored);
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

 const addRun = useCallback((run) => {
    setRuns(prev => [...prev, run]);
  }, []);

  const deleteRun = useCallback((id) => {
    setRuns(prev => prev.filter(run => run.id !== id));
  }, []);

  if (loading) return <p>Loading your runs...</p>; 

  return (
    <div>
      <h1>Your Runs</h1>
      <RunForm onAddRun={addRun} />
      <RunList runs={runs} onDelete={deleteRun} />
    </div>
  );
}
