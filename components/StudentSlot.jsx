import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function StudentSlot({ student, onClick, currentUser, onDelete }) {
  if (!student) {
    return /* @__PURE__ */ jsxDEV("div", { className: "student-slot", onClick, children: /* @__PURE__ */ jsxDEV("div", { className: "empty-slot-content", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "add-icon", children: "+" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 8,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { children: "Claim Spot" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 9,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 7,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 6,
      columnNumber: 7
    }, this);
  }
  const canDelete = currentUser?.username === "Quhope";
  const handleProjectClick = (e, projectId) => {
    if (projectId) {
      e.stopPropagation();
      window.open(`https://websim.com/p/${projectId}`, "_blank");
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "student-slot filled", onClick, children: [
    canDelete && /* @__PURE__ */ jsxDEV("div", { className: "slot-actions", children: /* @__PURE__ */ jsxDEV("button", { className: "action-btn", onClick: (e) => {
      e.stopPropagation();
      onDelete(student);
    }, title: "Delete", children: "\xD7" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 28,
      columnNumber: 11
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 27,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "photo-aspect-3x4", children: /* @__PURE__ */ jsxDEV("img", { src: student.photo_url, alt: student.name, className: "student-photo" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 32,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 31,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "student-info", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "student-name", children: student.nickname ? `${student.name} (${student.nickname})` : student.name }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 35,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "student-grade", children: student.grade }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 36,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "student-quote", children: [
        '"',
        student.quote,
        '"'
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 37,
        columnNumber: 9
      }, this),
      student.best_project_title && /* @__PURE__ */ jsxDEV("div", { className: "student-project", onClick: (e) => handleProjectClick(e, student.best_project_id), style: { cursor: "pointer", color: "var(--secondary)" }, children: student.best_project_title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 39,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 34,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 25,
    columnNumber: 5
  }, this);
}
export {
  StudentSlot
};
