import React, { Fragment, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../../components/header/Header";
import PageTitle from "../../components/pagetitle/PageTitle";
import Footer from "../../components/footer/Footer";
import Scrollbar from "../../components/scrollbar/scrollbar";
import CtaSection from "../../components/CtaSection/CtaSection";
import ModalVideo from "react-modal-video";
import srImg from "../../images/services/service_details_image_1.png";
import srImg2 from "../../images/services/service_details_image_2.webp";
import srImg3 from "../../images/services/service_details_image_3.webp";
import srImg4 from "../../images/services/service_details_image_4.webp";

import CertificateTemplate from "../../images/certificate_template.png";


import { getAuth } from "firebase/auth";
import { getFirestore, doc, getDoc, setDoc } from "firebase/firestore";
import jsPDF from "jspdf";

const auth = getAuth();
const db = getFirestore();

const curriculum = [
  {
    title: "What is a Computer",
    videoId: "RmbFJq2jADY&t",
    description:
      "Learn what a computer is, how it works, and the difference between hardware and software.",
    checklist: [
      "Identify what a computer is",
      "Understand hardware vs software",
      "Learn what programs do",
      "Know why computers need instructions",
    ],
    mcq: [
      {
        question: "Which of these is a computer?",
        options: ["Laptop", "Pencil", "Chair", "Book"],
        answer: "Laptop",
      },
      {
        question: "What is hardware?",
        options: [
          "The instructions for the computer",
          "The physical parts you can touch",
          "A type of software",
          "A video game",
        ],
        answer: "The physical parts you can touch",
      },
      {
        question: "What is software?",
        options: [
          "A program that tells the computer what to do",
          "The keyboard only",
          "A type of monitor",
          "A sandwich",
        ],
        answer: "A program that tells the computer what to do",
      },
      {
        question: "Why does a computer need step-by-step instructions?",
        options: [
          "It will automatically know everything",
          "Otherwise it won't work",
          "To make sandwiches",
          "To turn into a robot",
        ],
        answer: "Otherwise it won't work",
      },
      {
        question: "Which of these can you do on a computer?",
        options: ["Play games", "Send emails", "Draw pictures", "All of the above"],
        answer: "All of the above",
      },
      {
        question: "What is a program?",
        options: [
          "A set of instructions for the computer",
          "The monitor",
          "A type of bread",
          "A keyboard",
        ],
        answer: "A set of instructions for the computer",
      },
    ],
    images: [srImg, srImg2, srImg3],
  },
  {
    title: "Using Keyboard & Mouse",
    videoId: "dQw4w9WgXcQ",
    description: "Practice clicking, dragging, typing, and shortcuts.",
    checklist: [
      "Single click/double click",
      "Mouse drag/drop",
      "Basic typing skills",
    ],
    mcq: [
      {
        question: "What is double-click used for?",
        options: ["Open files", "Close files", "Move files", "Print files"],
        answer: "Open files",
      },
      {
        question: "Which tool moves the pointer?",
        options: ["Keyboard", "Mouse", "Monitor", "Printer"],
        answer: "Mouse",
      },
    ],
    images: [srImg2, srImg3, srImg4],
  },
  {
    title: "Desktop Navigation",
    videoId: "eX2qFMC8cFo",
    description:
      "Learn desktop navigation, icons, start menu, and file structure.",
    checklist: [
      "Open/close windows",
      "Use desktop icons",
      "Navigate start menu",
      "Understand file structure",
    ],
    mcq: [
      {
        question: "What is a folder?",
        options: ["A game", "A place to store files", "Software", "Printer"],
        answer: "A place to store files",
      },
      {
        question: "How to open a program?",
        options: [
          "Double-click icon",
          "Press spacebar",
          "Right-click desktop",
          "Turn off computer",
        ],
        answer: "Double-click icon",
      },
    ],
    images: [srImg2, srImg3, srImg4],
  },
  {
    title: "Opening Programs",
    videoId: "placeholder1",
    description: "Learn to open applications safely and understand windows.",
    checklist: ["Find program icon", "Double-click to open", "Close properly"],
    mcq: [],
    images: [srImg2, srImg3],
  },
  {
    title: "Managing Files",
    videoId: "placeholder2",
    description: "Learn creating, moving, and deleting files safely.",
    checklist: ["Create file", "Move file", "Delete file", "Organize folders"],
    mcq: [],
    images: [srImg2, srImg4],
  },
  {
    title: "Basic Typing Skills",
    videoId: "placeholder3",
    description: "Practice typing letters, numbers, and using basic shortcuts.",
    checklist: [
      "Type letters",
      "Type numbers",
      "Use spacebar",
      "Use backspace",
    ],
    mcq: [],
    images: [srImg3, srImg4],
  },
  {
    title: "Using Paint & Simple Apps",
    videoId: "placeholder4",
    description: "Learn to use Paint and other basic apps for fun.",
    checklist: ["Open Paint", "Draw shapes", "Save your work"],
    mcq: [],
    images: [srImg2, srImg3],
  },
  {
    title: "Computer Safety & Care",
    videoId: "placeholder5",
    description:
      "Understand basic rules to keep your computer safe and healthy.",
    checklist: ["Keep computer clean", "Avoid spills", "Proper shutdown"],
    mcq: [],
    images: [srImg2, srImg4],
  },
];

// --- Checklist Component ---
const Checklist = ({ items, completed, toggle }) => (
  <ul style={{ listStyle: "none", paddingLeft: 0, marginBottom: 20 }}>
    {items.map((item, i) => (
      <li
        key={i}
        onClick={() => toggle(i)}
        style={{
          padding: 14,
          margin: "10px 0",
          background: completed.includes(i)
            ? "linear-gradient(90deg, #0c55db, #3f8efc)"
            : "#e0f0ff",
          color: completed.includes(i) ? "#fff" : "#0c55db",
          borderRadius: 18,
          cursor: "pointer",
          fontWeight: completed.includes(i) ? "bold" : "500",
          display: "flex",
          alignItems: "center",
          gap: 14,
          transition: "all 0.4s ease",
          transform: completed.includes(i) ? "scale(1.03)" : "scale(1)",
          boxShadow: completed.includes(i)
            ? "0 8px 20px rgba(0,0,0,0.25)"
            : "0 3px 10px rgba(0,0,0,0.1)",
        }}
      >
        <span
          style={{
            display: "inline-block",
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: `2px solid ${completed.includes(i) ? "#fff" : "#0c55db"}`,
            backgroundColor: completed.includes(i) ? "#fff" : "transparent",
            color: completed.includes(i) ? "#0c55db" : "transparent",
            textAlign: "center",
            lineHeight: "24px",
            fontWeight: "bold",
            fontSize: 16,
            transition: "all 0.3s ease",
            transform: completed.includes(i) ? "scale(1.3)" : "scale(1)",
          }}
        >
          {completed.includes(i) ? "✔" : ""}
        </span>
        {item}
      </li>
    ))}
  </ul>
);

// --- MCQ Component ---
const MCQ = ({ questions, answers, handleAnswer, currentIndex }) => {
  if (!questions || questions.length === 0) return null;
  return (
    <div className="mt-4">
      <h5>Mini Quiz</h5>
      {questions.map((q, i) => (
        <div
          key={i}
          style={{
            border: "1px solid #cce0ff",
            borderRadius: 15,
            padding: 14,
            marginBottom: 12,
            backgroundColor: "#f0f8ff",
            transition: "all 0.3s ease",
          }}
        >
          <p style={{ fontWeight: "bold", marginBottom: 10 }}>{q.question}</p>
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(i, opt)}
              style={{
                padding: "6px 14px",
                margin: "5px 5px 0 0",
                borderRadius: 10,
                border: "1px solid #0c55db",
                backgroundColor:
                  answers[`${currentIndex}-${i}`] === opt ? "#0c55db" : "#fff",
                color:
                  answers[`${currentIndex}-${i}`] === opt ? "#fff" : "#0c55db",
                cursor: "pointer",
                fontWeight: "bold",
                transition: "all 0.3s ease",
              }}
            >
              {opt}
            </button>
          ))}
          {answers[`${currentIndex}-${i}`] &&
            (answers[`${currentIndex}-${i}`] === q.answer ? (
              <span
                style={{ color: "green", fontWeight: "bold", marginLeft: 10 }}
              >
                Correct ✅
              </span>
            ) : (
              <span
                style={{ color: "red", fontWeight: "bold", marginLeft: 10 }}
              >
                Wrong ❌
              </span>
            ))}
        </div>
      ))}
    </div>
  );
};

// --- Main Component ---
const LessonPageButter = () => {
  const { slug } = useParams();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openVideo, setOpenVideo] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(null);
  const [mcqAnswers, setMcqAnswers] = useState({});
  const [completedChecklist, setCompletedChecklist] = useState([]);
  const [showDescription, setShowDescription] = useState(true);
  const [userLessonProgress, setUserLessonProgress] = useState({});
  const [userName, setUserName] = useState("Student");

  const step = curriculum[currentIndex] || {
    title: "",
    description: "",
    checklist: [],
    mcq: [],
    images: [],
    videoId: ""
  };

  useEffect(() => {
    const fetchProgress = async () => {
      const user = auth.currentUser;
      if (!user) return;
      const docRef = doc(db, "lessonProgress", user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setUserLessonProgress(docSnap.data());
      }
      setUserName(user.displayName || "Student");
    };
    fetchProgress();
  }, []);

  const updateProgress = async (lessonIndex) => {
    const user = auth.currentUser;
    if (!user) return;
    const docRef = doc(db, "lessonProgress", user.uid);
    const data = { ...userLessonProgress, [lessonIndex]: true };
    await setDoc(docRef, data);
    setUserLessonProgress(data);
  };

  const handleLessonClick = (index) => {
    setCurrentIndex(index);
    setCompletedChecklist([]);
  };

  const nextLesson = () =>
    currentIndex < curriculum.length - 1 && setCurrentIndex(currentIndex + 1);
  const prevLesson = () =>
    currentIndex > 0 && setCurrentIndex(currentIndex - 1);

  const toggleChecklist = (index) =>
    setCompletedChecklist((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );

  const handleMCQ = (i, option) =>
    setMcqAnswers({ ...mcqAnswers, [`${currentIndex}-${i}`]: option });

  const allMCQCorrect = step.mcq.every(
    (q, i) => mcqAnswers[`${currentIndex}-${i}`] === q.answer
  );

  const lessonComplete =
    step.checklist.length === completedChecklist.length && allMCQCorrect;

  useEffect(() => {
    if (lessonComplete) updateProgress(currentIndex);
  }, [lessonComplete]);

  const allLessonsComplete =
    Object.keys(userLessonProgress).length === curriculum.length &&
    curriculum.every((_, idx) => userLessonProgress[idx]);

  const sidebarItemStyle = (active) => ({
    padding: "12px 10px",
    margin: "6px 0",
    borderRadius: 10,
    cursor: "pointer",
    fontWeight: active ? "bold" : "500",
    boxShadow: active ? "0 5px 15px rgba(0,0,0,0.2)" : "none",
    transition: "all 0.3s ease",
  });

  const buttonStyle = (disabled, gradient) => ({
    padding: "10px 20px",
    borderRadius: 12,
    border: "none",
    background: gradient,
    color: "#fff",
    fontWeight: "bold",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "all 0.3s ease",
  });

  const downloadCertificate = () => {
  const doc = new jsPDF({
    orientation: "landscape", 
    unit: "px", 
    format: [800, 600], 
  });

  // Add the PNG background
  doc.addImage(
    CertificateTemplate, // imported PNG
    "PNG",
    0,
    0,
    800, // width (adjust if needed)
    600  // height (adjust if needed)
  );

  // Add the user name dynamically
  doc.setFont("helvetica", "bold");
  doc.setFontSize(36);
  doc.setTextColor(0, 0, 139); // navy color, adjust to match your template
  doc.text(userName, 400, 300, { align: "center" }); // adjust x, y to fit template

  // Save the PDF
  doc.save(`Certificate_${userName}.pdf`);
};




  return (
    <Fragment>
      <Header />
      <main style={{ backgroundColor: "#eef6ff", minHeight: "100vh" }}>
        <PageTitle
          pageTitle="Computer Basics for Kids"
          pagesub="Interactive Lesson"
          pageTop="Lessons"
        />
        <div className="container py-5">
          <div className="row">
            {/* Sidebar */}
            <div className="col-lg-3 mb-4">
              <div
                style={{
                  backgroundColor: "#fff",
                  padding: 20,
                  borderRadius: 20,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  position: "sticky",
                  top: 20,
                  maxHeight: "80vh",
                  overflowY: "auto",
                }}
              >
                <h5
                  style={{
                    color: "#0c55db",
                    fontWeight: "bold",
                    marginBottom: 15,
                  }}
                >
                  Lessons
                </h5>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  {curriculum.map((c, i) => {
                    const completed = userLessonProgress[i];
                    return (
                      <li
                        key={i}
                        onClick={() => handleLessonClick(i)}
                        style={{
                          ...sidebarItemStyle(i === currentIndex),
                          background: i === currentIndex
                            ? "linear-gradient(90deg, #0c55db, #3f8efc)"
                            : completed
                            ? "linear-gradient(90deg, #34d399, #10b981)"
                            : "#e0e7ff",
                          color: i === currentIndex || completed ? "#fff" : "#0c55db",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        {c.title}
                        {completed && <span>✅</span>}
                      </li>
                    );
                  })}
                </ul>
                <div
                  style={{
                    marginTop: 20,
                    height: 8,
                    backgroundColor: "#0c55db",
                    width: `${((currentIndex + 1) / curriculum.length) * 100}%`,
                    borderRadius: 5,
                    transition: "width 0.3s ease",
                  }}
                />
              </div>
            </div>

            {/* Lesson Content */}
            <div className="col-lg-9">
              <div
                style={{
                  backgroundColor: "#fff",
                  padding: 35,
                  borderRadius: 20,
                  boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                }}
              >
                <h3 style={{ color: "#0c55db", marginBottom: 15 }}>
                  {step.title}
                </h3>
                <button
                  onClick={() => setShowDescription(!showDescription)}
                  style={{
                    backgroundColor: "#f0f8ff",
                    border: "1px solid #0c55db",
                    color: "#0c55db",
                    padding: "6px 12px",
                    borderRadius: 10,
                    cursor: "pointer",
                    fontWeight: "bold",
                    marginBottom: 15,
                  }}
                >
                  {showDescription ? "Hide Description ▲" : "Show Description ▼"}
                </button>
                {showDescription && <p>{step.description}</p>}

                <div className="position-relative my-4">
                  <img
                    src={step.images[0]}
                    alt="Lesson Video"
                    style={{ width: "100%", borderRadius: 20 }}
                  />
                  <button
                    onClick={() => {
                      setOpenVideo(true);
                      setVideoPlaying(step.videoId);
                    }}
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      backgroundColor: "#ff4b2b",
                      border: "none",
                      borderRadius: "50%",
                      width: 90,
                      height: 90,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      fontSize: 36,
                      cursor: "pointer",
                    }}
                  >
                    ▶
                  </button>
                </div>

                <Checklist
                  items={step.checklist}
                  completed={completedChecklist}
                  toggle={toggleChecklist}
                />

                <MCQ
                  questions={step.mcq}
                  answers={mcqAnswers}
                  handleAnswer={handleMCQ}
                  currentIndex={currentIndex}
                />

                <div className="d-flex justify-content-between mt-4">
                  <button
                    style={buttonStyle(currentIndex === 0, "#0c55db")}
                    onClick={prevLesson}
                    disabled={currentIndex === 0}
                  >
                    Previous
                  </button>
                  <button
                    style={buttonStyle(
                      currentIndex === curriculum.length - 1,
                      "#0c55db"
                    )}
                    onClick={nextLesson}
                    disabled={currentIndex === curriculum.length - 1}
                  >
                    Next
                  </button>
                </div>

                {allLessonsComplete && (
                  <div className="mt-5">
                    <button
                      onClick={downloadCertificate}
                      style={{
                        ...buttonStyle(
                          false,
                          "linear-gradient(90deg, #0c55db, #3f8efc)"
                        ),
                        width: "100%",
                        fontSize: 18,
                        padding: 12,
                      }}
                    >
                      Download Certificate 🎓
                    </button>

                    
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        
        <CtaSection />
      </main>
      <Footer />

      {openVideo && (
        <ModalVideo
          channel="youtube"
          isOpen={openVideo}
          videoId={videoPlaying}
          onClose={() => setOpenVideo(false)}
        />
      )}
      <Scrollbar />
    </Fragment>
  );
};

export default LessonPageButter;
