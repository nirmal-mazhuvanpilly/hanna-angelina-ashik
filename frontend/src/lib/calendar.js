// Generate ICS file content for "Add to Calendar"
export const generateICS = () => {
  // Event: 22 May 2026, 5:00 PM to 9:00 PM IST
  // IST = UTC+5:30 → 5:00 PM IST = 11:30 UTC; 9:00 PM IST = 15:30 UTC
  const dtStart = "20260522T113000Z";
  const dtEnd = "20260522T153000Z";
  const dtStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Hanna 1st Birthday//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:hanna-1st-bday-${Date.now()}@invite`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    "SUMMARY:Hanna Angelina Ashik's 1st Birthday 🎂",
    "DESCRIPTION:Join us as our little Hanna turns ONE! Cake cutting at 6 PM.",
    "LOCATION:Spicy Kitchen\\, Marathakara",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return ics;
};

export const downloadICS = () => {
  const blob = new Blob([generateICS()], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "Hanna-1st-Birthday.ics";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
