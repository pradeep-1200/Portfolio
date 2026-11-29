import { useState, useEffect } from 'react';

function getKolkataTime() {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

export function useClock() {
  const [time, setTime] = useState(getKolkataTime);

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getKolkataTime());
    }, 30_000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default useClock;
