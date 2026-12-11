const openingStatus = document.querySelector("#opening-status");
const openingHours = [...document.querySelectorAll(".hours-table [data-day][data-hours]")];
const parisClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Paris",
  weekday: "short",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23"
});

const weekdays = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 0
};

function toMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function updateOpeningStatus() {
  const parts = Object.fromEntries(
    parisClock.formatToParts(new Date()).map(({ type, value }) => [type, value])
  );
  const today = weekdays[parts.weekday];
  const now = Number(parts.hour) * 60 + Number(parts.minute);
  const isOpen = openingHours.some((row) => {
    if (Number(row.dataset.day) !== today) return false;

    return row.dataset.hours.split(",").some((interval) => {
      const [start, end] = interval.split("-").map(toMinutes);
      return now >= start && now < end;
    });
  });

  openingStatus.textContent = isOpen ? "Ouvert maintenant" : "Fermé";
}

updateOpeningStatus();
window.setInterval(updateOpeningStatus, 60_000);
