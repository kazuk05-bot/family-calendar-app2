import "./Tabs.css";

function Tabs({ activeTab, setActiveTab }) {
  return (
    <div className="tabs">
      <button
        className={activeTab === "group" ? "active" : ""}
        onClick={() => setActiveTab("group")}
      >
        グループ
      </button>

      <button
        className={activeTab === "calendar" ? "active" : ""}
        onClick={() => setActiveTab("calendar")}
      >
        予定
      </button>
    </div>
  );
}

export default Tabs;