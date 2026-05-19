import "./Calendar.css";

function MonthView({ openModal }) {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div className="month-grid">
      {days.map((day) => (
        <div
          key={day}
          className="day-cell"
          onClick={openModal}
        >
          <div className="day-number">
            {day}
          </div>
        </div>
      ))}
    </div>
  );
}

export default MonthView;