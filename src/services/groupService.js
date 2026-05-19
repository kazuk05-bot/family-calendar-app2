import {
  addDoc,
  collection
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export const createGroup = async (groupName) => {
  const docRef = await addDoc(collection(db, "groups"), {
    name: groupName,
    createdAt: new Date()
  });

  return docRef.id;
};