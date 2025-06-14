import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, useRef, useMemo } from "react";
import { createRoot } from "react-dom/client";
import { WebsimSocket } from "@websim/websim-socket";
import { room, retryOperation, getGradeFromJoinDate } from "./utils.js";
import { useYearbookData } from "./hooks/useYearbookData.js";
import { CoverPage } from "./components/CoverPage.jsx";
import { ContentsPage } from "./components/ContentsPage.jsx";
import { YearbookPage } from "./components/YearbookPage.jsx";
import { AutographPage } from "./components/AutographPage.jsx";
import { StudentModal } from "./components/StudentModal.jsx";
import { StudentPreviewModal } from "./components/StudentPreviewModal.jsx";
import { Navigation } from "./components/Navigation.jsx";
import { Notification } from "./components/Notification.jsx";
import { AdminControls } from "./components/AdminControls.jsx";
import { AutographEditControls } from "./components/AutographEditControls.jsx";
const maxConnectionRetries = 5;
function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState("next");
  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [previewingStudent, setPreviewingStudent] = useState(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [notification, setNotification] = useState(null);
  const [userProjects, setUserProjects] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [joinDateFromApi, setJoinDateFromApi] = useState(null);
  const [editingAutograph, setEditingAutograph] = useState(null);
  const [roomInitialized, setRoomInitialized] = useState(false);
  const [isReconnecting, setIsReconnecting] = useState(false);
  const [connectionRetries, setConnectionRetries] = useState(0);
  const initAttemptRef = useRef(0);
  const mountedRef = useRef(true);
  const { rawStudents, autographs, showcases, processedStudents, sections, totalPages, getSectionForPage } = useYearbookData(roomInitialized);
  useEffect(() => {
    mountedRef.current = true;
    let initTimeout;
    async function initializeRoom() {
      if (!mountedRef.current || roomInitialized) return;
      try {
        setIsReconnecting(true);
        initAttemptRef.current++;
        console.log(`Initializing room (attempt ${initAttemptRef.current})...`);
        await room.initialize();
        if (mountedRef.current) {
          console.log("Room initialized successfully");
          setRoomInitialized(true);
          setConnectionRetries(0);
          setIsReconnecting(false);
        }
      } catch (error) {
        console.error(`Room initialization failed:`, error);
        if (mountedRef.current) {
          setConnectionRetries(initAttemptRef.current);
          if (initAttemptRef.current < maxConnectionRetries) {
            const delay = Math.min(1e3 * Math.pow(2, initAttemptRef.current - 1), 8e3);
            setTimeout(initializeRoom, delay);
          } else {
            console.error("Max initialization attempts reached");
            setIsReconnecting(false);
            showNotification("Connection issues detected. Some features may be limited.", "error");
          }
        }
      }
    }
    initializeRoom();
    return () => {
      mountedRef.current = false;
    };
  }, [roomInitialized]);
  useEffect(() => {
    async function loadUser() {
      try {
        const user = await window.websim.getCurrentUser();
        setCurrentUser(user);
        if (user?.username) {
          const res = await fetch(`/api/v1/users/${user.username}`);
          if (res.ok) {
            const { user: apiUser } = await res.json();
            setJoinDateFromApi(apiUser?.created_at || null);
          }
          const pjres = await fetch(`/api/v1/users/${user.username}/projects?posted=true`);
          const pjdata = await pjres.json();
          setUserProjects(pjdata.projects?.data || []);
        }
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    }
    loadUser();
  }, []);
  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
  };
  const handlePageFlip = (direction) => {
    if (isFlipping) return;
    setFlipDirection(direction);
    let newPage;
    const isSinglePageView = window.innerWidth <= 700;
    const increment = isSinglePageView ? 1 : 2;
    if (direction === "next") {
      if (currentPage === 0) newPage = 1;
      else if (currentPage === 1) newPage = sections["Senior Photos"].start;
      else newPage = Math.min(currentPage + increment, totalPages);
    } else {
      if (currentPage <= sections["Senior Photos"].start) newPage = 1;
      else if (currentPage === 1) newPage = 0;
      else newPage = Math.max(currentPage - increment, 0);
    }
    if (newPage !== void 0 && newPage !== currentPage) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(newPage);
        setIsFlipping(false);
      }, 800);
    }
  };
  const jumpToPage = (page) => {
    if (isFlipping) return;
    if (page !== currentPage) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(page);
        setIsFlipping(false);
      }, 800);
    }
  };
  const jumpToSection = (sectionName) => {
    const section = sections[sectionName];
    if (section) {
      jumpToPage(section.start);
    }
  };
  const handleSlotClick = async (student, pageNum, slotNum) => {
    if (!roomInitialized) return showNotification("Connection not ready. Please wait...", "error");
    if (!currentUser) return showNotification("You must be logged in to interact.", "error");
    const userHasEntry = rawStudents.some((s) => s.name === currentUser.username);
    if (student) {
      if (student.name === currentUser.username) {
        setEditingStudent(student);
        setShowModal(true);
      } else {
        setPreviewingStudent(student);
        setShowPreviewModal(true);
      }
    } else {
      if (userHasEntry) return showNotification("You already have a spot in the yearbook.", "error");
      const userGrade = getGradeFromJoinDate(joinDateFromApi);
      if (!userGrade) return showNotification("Your grade couldn't be determined.", "error");
      const section = getSectionForPage(pageNum);
      if (section && section.grade && userGrade !== section.grade) {
        return showNotification(`This section is for ${section.grade}s.`, "error");
      }
      setEditingStudent(null);
      setSelectedSlot({ page: pageNum, slot: slotNum });
      setShowModal(true);
    }
  };
  const handleAutographPageClick = (pageNum, x, y) => {
    if (editingAutograph) return;
    if (!currentUser) return showNotification("Please log in to sign the yearbook.", "error");
    const newDraft = {
      username: currentUser.username,
      message: "Your signature here!",
      color: "#00FFFF",
      size: 24,
      font: "Brush Script MT",
      rotation: Math.floor(Math.random() * 20 - 10),
      x,
      y,
      page: pageNum
    };
    setEditingAutograph(newDraft);
  };
  const handleAutographClick = (autograph) => {
    if (autograph.username === currentUser?.username) {
      setEditingAutograph(autograph);
    } else {
      showNotification(`This signature belongs to ${autograph.username}.`);
    }
  };
  const handleAutographChange = (updatedAutograph) => {
    setEditingAutograph(updatedAutograph);
  };
  const handleAutographSave = async (autographData) => {
    try {
      await retryOperation(() => room.collection("autograph").upsert(autographData));
      setEditingAutograph(null);
      showNotification("Autograph saved!", "success");
    } catch (error) {
      console.error("Failed to save autograph:", error);
      showNotification("Could not save autograph.", "error");
    }
  };
  const handleAutographDelete = async (autographData) => {
    if (!autographData.id) {
      setEditingAutograph(null);
      return;
    }
    if (window.confirm("Are you sure you want to delete this autograph?")) {
      try {
        await retryOperation(() => room.collection("autograph").delete(autographData.id));
        setEditingAutograph(null);
        showNotification("Autograph deleted!", "success");
      } catch (error) {
        console.error("Failed to delete autograph:", error);
        showNotification("Could not delete autograph.", "error");
      }
    }
  };
  const renderCurrentView = () => {
    if (currentPage === 0) return /* @__PURE__ */ jsxDEV(CoverPage, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 250,
      columnNumber: 35
    }, this);
    if (currentPage === 1) return /* @__PURE__ */ jsxDEV(ContentsPage, { onSectionClick: jumpToSection, sections }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 251,
      columnNumber: 35
    }, this);
    const section = getSectionForPage(currentPage);
    if (!section) return /* @__PURE__ */ jsxDEV("div", { children: "Page not found" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 254,
      columnNumber: 26
    }, this);
    if (section.type === "autographs") {
      const leftPage = Math.floor(currentPage / 2) * 2;
      return /* @__PURE__ */ jsxDEV("div", { className: "yearbook-spread-2page", children: [
        /* @__PURE__ */ jsxDEV(
          AutographPage,
          {
            pageNum: leftPage,
            autographs,
            position: "left",
            onPageClick: handleAutographPageClick,
            onAutographClick: handleAutographClick,
            editingAutograph,
            currentUser
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 261,
            columnNumber: 11
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "book-spine" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 270,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(
          AutographPage,
          {
            pageNum: leftPage + 1,
            autographs,
            position: "right",
            onPageClick: handleAutographPageClick,
            onAutographClick: handleAutographClick,
            editingAutograph,
            currentUser
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 271,
            columnNumber: 11
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 260,
        columnNumber: 9
      }, this);
    }
    if (section.type === "students") {
      const isSinglePageView = window.innerWidth <= 700;
      const leftPageNum = isSinglePageView ? currentPage : Math.floor((currentPage - section.start) / 2) * 2 + section.start;
      const rightPageNum = leftPageNum + 1;
      const leftSection = getSectionForPage(leftPageNum);
      const rightSection = getSectionForPage(rightPageNum);
      const getStudentsForGrade = (grade) => processedStudents[grade] || [];
      return /* @__PURE__ */ jsxDEV("div", { className: "yearbook-spread-2page", children: [
        /* @__PURE__ */ jsxDEV(
          YearbookPage,
          {
            pageNum: leftPageNum,
            students: leftSection?.grade ? getStudentsForGrade(leftSection.grade) : [],
            section: leftSection,
            onSlotClick: handleSlotClick,
            position: "left"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 295,
            columnNumber: 12
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "book-spine" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 302,
          columnNumber: 12
        }, this),
        /* @__PURE__ */ jsxDEV(
          YearbookPage,
          {
            pageNum: rightPageNum,
            students: rightSection?.grade ? getStudentsForGrade(rightSection.grade) : [],
            section: rightSection,
            onSlotClick: handleSlotClick,
            position: "right"
          },
          void 0,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 303,
            columnNumber: 12
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 294,
        columnNumber: 10
      }, this);
    }
    return /* @__PURE__ */ jsxDEV("div", { children: "Loading..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 314,
      columnNumber: 12
    }, this);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "yearbook-container", children: [
    isReconnecting && /* @__PURE__ */ jsxDEV("div", { className: "connection-status", children: [
      "Reconnecting... (",
      connectionRetries,
      "/",
      maxConnectionRetries,
      ")"
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 319,
      columnNumber: 26
    }, this),
    renderCurrentView(),
    /* @__PURE__ */ jsxDEV(Navigation, { currentPage, totalPages, onFlip: handlePageFlip, onJump: jumpToPage }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 325,
      columnNumber: 7
    }, this),
    showModal && /* @__PURE__ */ jsxDEV(
      StudentModal,
      {
        student: editingStudent,
        slot: selectedSlot,
        userProjects,
        currentUser,
        joinDateFromApi,
        onClose: () => {
          setShowModal(false);
          setEditingStudent(null);
          setSelectedSlot(null);
        },
        onSave: () => {
          setShowModal(false);
          showNotification("Entry saved successfully!");
        },
        onDelete: () => {
          setShowModal(false);
          showNotification("Entry removed successfully!");
        }
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 328,
        columnNumber: 9
      },
      this
    ),
    showPreviewModal && /* @__PURE__ */ jsxDEV(
      StudentPreviewModal,
      {
        student: previewingStudent,
        onClose: () => setShowPreviewModal(false)
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 351,
        columnNumber: 9
      },
      this
    ),
    editingAutograph && /* @__PURE__ */ jsxDEV(
      AutographEditControls,
      {
        autograph: editingAutograph,
        onChange: handleAutographChange,
        onSave: handleAutographSave,
        onCancel: () => setEditingAutograph(null),
        onDelete: handleAutographDelete
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 358,
        columnNumber: 9
      },
      this
    ),
    notification && /* @__PURE__ */ jsxDEV(
      Notification,
      {
        message: notification.message,
        type: notification.type,
        onClose: () => setNotification(null)
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 368,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 318,
    columnNumber: 5
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 379,
  columnNumber: 13
}));
