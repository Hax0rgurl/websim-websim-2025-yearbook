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
  const renderCurrentView = () => {
    if (currentPage === 0) return /* @__PURE__ */ jsxDEV(CoverPage, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 190,
      columnNumber: 35
    }, this);
    if (currentPage === 1) return /* @__PURE__ */ jsxDEV(ContentsPage, { onSectionClick: jumpToSection, sections }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 191,
      columnNumber: 35
    }, this);
    const section = getSectionForPage(currentPage);
    if (!section) return /* @__PURE__ */ jsxDEV("div", { children: "Page not found" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 194,
      columnNumber: 26
    }, this);
    if (section.type === "autographs") {
      const leftPage = Math.floor(currentPage / 2) * 2;
      return /* @__PURE__ */ jsxDEV("div", { className: "yearbook-spread-2page", children: [
        /* @__PURE__ */ jsxDEV(AutographPage, { pageNum: leftPage, autographs, position: "left" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 201,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "book-spine" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 202,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV(AutographPage, { pageNum: leftPage + 1, autographs, position: "right" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 203,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 200,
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
            lineNumber: 219,
            columnNumber: 12
          },
          this
        ),
        /* @__PURE__ */ jsxDEV("div", { className: "book-spine" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 226,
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
            lineNumber: 227,
            columnNumber: 12
          },
          this
        )
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 218,
        columnNumber: 10
      }, this);
    }
    return /* @__PURE__ */ jsxDEV("div", { children: "Loading..." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 238,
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
      lineNumber: 243,
      columnNumber: 26
    }, this),
    renderCurrentView(),
    /* @__PURE__ */ jsxDEV(Navigation, { currentPage, totalPages, onFlip: handlePageFlip, onJump: jumpToPage }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 249,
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
        lineNumber: 252,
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
        lineNumber: 275,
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
        lineNumber: 282,
        columnNumber: 9
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 242,
    columnNumber: 5
  }, this);
}
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 293,
  columnNumber: 13
}));
