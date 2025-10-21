import { useState } from "react";
import { calculatePace } from "./calculations";
import styled from "styled-components";
import { v4 as uuidv4 } from "uuid";

// Styled Components
const StyledForm = styled.form`
  padding: 0.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const StyledButton = styled.button`
  padding: 0.5rem;
  margin-top: 0.5rem;
  &:disabled {
    font-style: italic;
  }
`;

const PacePreview = styled.p`
  font-weight: bold;
  color: #2563eb;
`;

export default function RunForm({ onAddRun, unit}) {
  const [form, setForm] = useState({ date: "", distance: "", time: "", notes: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.date || !form.distance || !form.time) {
      return alert("Date, distance, and time are required!");
    }

    onAddRun({ ...form, id: uuidv4() });
    setForm({ date: "", distance: "", time: "", notes: "" });
  }

  const pace = calculatePace(form.distance, form.time);

  return (
    <StyledForm onSubmit={handleSubmit}>
      <label>Date:</label>
      <input type="date" name="date" value={form.date} onChange={handleChange} />

      <label>Distance ({unit}):</label>
      <input type="number" name="distance" value={form.distance} onChange={handleChange} />

      <label>Time (min):</label>
      <input type="number" name="time" value={form.time} onChange={handleChange} />

      <PacePreview>Pace: {pace} {unit}</PacePreview>

      <label>Notes:</label>
      <input type="text" name="notes" value={form.notes} onChange={handleChange} />

      <StyledButton type="submit">Add Run</StyledButton>
    </StyledForm>
  );
}