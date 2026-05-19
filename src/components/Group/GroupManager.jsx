import { useState } from "react";
import { createGroup } from "../../services/groupService";
import "./GroupManager.css";

function GroupManager({ groupId, setGroupId }) {
  const [groupName, setGroupName] = useState("");

  const handleCreate = async () => {
    const id = await createGroup(groupName);

    window.location.href = `/?groupId=${id}`;
  };

  return (
    <div className="group-manager">
      <input
        type="text"
        placeholder="グループ名"
        value={groupName}
        onChange={(e) => setGroupName(e.target.value)}
      />

      <button onClick={handleCreate}>
        グループ作成
      </button>

      <div className="group-id">
        現在のGroupID: {groupId}
      </div>
    </div>
  );
}

export default GroupManager;