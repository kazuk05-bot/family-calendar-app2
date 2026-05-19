import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export const addMember = async (
  groupId,
  member
) => {
  await addDoc(
    collection(
      db,
      "groups",
      groupId,
      "members"
    ),
    member
  );
};

export const deleteMember = async (
  groupId,
  memberId
) => {
  await deleteDoc(
    doc(
      db,
      "groups",
      groupId,
      "members",
      memberId
    )
  );
};

export const subscribeMembers = (
  groupId,
  callback
) => {
  const q = query(
    collection(
      db,
      "groups",
      groupId,
      "members"
    )
  );

  return onSnapshot(q, (snapshot) => {
    const members = snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data()
      })
    );

    callback(members);
  });
};