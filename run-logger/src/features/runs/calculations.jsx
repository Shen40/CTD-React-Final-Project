export function calculatePace(distance, timeMinutes) {
  if (!distance || !timeMinutes) return "0:00";

  const paceMinutes = timeMinutes / distance;

  const minutes = Math.floor(paceMinutes);
  const seconds = Math.round((paceMinutes - minutes) * 60);

  
  const secondsStr = seconds < 10 ? `0${seconds}` : seconds;

  return `${minutes}:${secondsStr} /mi`;
}

