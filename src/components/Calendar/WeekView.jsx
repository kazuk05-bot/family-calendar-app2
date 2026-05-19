import "./Calendar.css";

function WeekView() {
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="week-view">
      {hours.map((hour) => (
        <div key={hour} className="hour-row">
          <div className="hour-label">
            {hour}:00
          </div>
        </div>
      ))}
    </div>
  );
}

export default WeekView;