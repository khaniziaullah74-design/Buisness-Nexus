const calendar = document.getElementById("calendar");

function generateCalendar() {
  const date = new Date();
  const year = date.getFullYear();
  const month = date.getMonth();

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];

  const firstDay = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  calendar.innerHTML = "";

  // header
  const header = document.createElement("div");
  header.className = "calendar-header";
  header.innerHTML = `<h4>${monthNames[month]} ${year}</h4>`;
  calendar.appendChild(header);

  // weekdays
  const weekRow = document.createElement("div");
  weekRow.className = "calendar-week";

  const weekDays = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
  weekDays.forEach(day => {
    const d = document.createElement("div");
    d.textContent = day;
    weekRow.appendChild(d);
  });

  calendar.appendChild(weekRow);

  
  const grid = document.createElement("div");
  grid.className = "calendar-grid";

  let start = firstDay === 0 ? 6 : firstDay - 1;

  for (let i = 0; i < start; i++) {
    grid.appendChild(document.createElement("div"));
  }

  for (let day = 1; day <= totalDays; day++) {
    const dayBox = document.createElement("div");
    dayBox.className = "calendar-day";
    dayBox.textContent = day;
    grid.appendChild(dayBox);
  }

  calendar.appendChild(grid);
}

generateCalendar();