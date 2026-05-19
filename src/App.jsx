import { useEffect, useState } from "react";
import Tabs from "./components/Tabs/Tabs";
import GroupManager from "./components/Group/GroupManager";
import MonthView from "./components/Calendar/MonthView";
import WeekView from "./components/Calendar/WeekView";
import DayView from "./components/Calendar/DayView";
import EventModal from "./components/Modal/EventModal";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("calendar");
  const [viewMode, setViewMode] = useState("month");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [groupId, setGroupId] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get("groupId");

    if (id) {
      setGroupId(id);
    }
  }, []);

  return (
    <div className="app">
      <header className="header">
        <h1>Family Calendar</h1>
      </header>

      <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {activeTab === "group" && (
        <GroupManager groupId={groupId} setGroupId={setGroupId} />
      )}

      {activeTab === "calendar" && (
        <>
          <div className="view-switch">
            <button onClick={() => setViewMode("month")}>月</button>
            <button onClick={() => setViewMode("week")}>週</button>
            <button onClick={() => setViewMode("day")}>日</button>
          </div>

          {viewMode === "month" && (
            <MonthView
              groupId={groupId}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              openModal={() => setModalOpen(true)}
            />
          )}

          {viewMode === "week" && (
            <WeekView
              groupId={groupId}
              selectedDate={selectedDate}
              openModal={() => setModalOpen(true)}
            />
          )}

          {viewMode === "day" && (
            <DayView
              groupId={groupId}
              selectedDate={selectedDate}
              openModal={() => setModalOpen(true)}
            />
          )}

          <EventModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            selectedEvent={selectedEvent}
            groupId={groupId}
          />
        </>
      )}
    </div>
  );
}

export default App;