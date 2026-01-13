// src/components/Lesson.js
import React, { useEffect, useState } from "react";
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebaseConfig";

const Lesson = ({ userId, lesson }) => {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    trackLessonOpen();
  }, []);

  const trackLessonOpen = async () => {
    const lessonRef = doc(db, "progress", userId, "lessons", lesson.id);
    const lessonSnap = await getDoc(lessonRef);

    if (!lessonSnap.exists()) {
      await setDoc(lessonRef, {
        status: "in_progress",
        lastViewedAt: serverTimestamp(),
        progressPercent: 0
      });
      setProgress({ status: "in_progress", progressPercent: 0 });
    } else {
      await updateDoc(lessonRef, { lastViewedAt: serverTimestamp() });
      setProgress(lessonSnap.data());
    }
  };

  const markComplete = async () => {
    const lessonRef = doc(db, "progress", userId, "lessons", lesson.id);
    await updateDoc(lessonRef, {
      status: "completed",
      completedAt: serverTimestamp(),
      progressPercent: 100
    });
    setProgress({ status: "completed", progressPercent: 100 });
  };

  return (
    <div style={{ border: "1px solid #ccc", padding: "20px", margin: "10px 0" }}>
      <h3>{lesson.title}</h3>
      <p>{lesson.description}</p>
      <p>Status: {progress?.status || "not_started"}</p>
      <p>Progress: {progress?.progressPercent || 0}%</p>
      {progress?.status !== "completed" && (
        <button onClick={markComplete}>Mark as Complete</button>
      )}
    </div>
  );
};

export default Lesson;
