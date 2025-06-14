import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { SLOTS_PER_PAGE } from "../constants.js";
import { StudentSlot } from "./StudentSlot.jsx";
function YearbookPage({ pageNum, students, section, onSlotClick, position, currentUser }) {
  const pageTitle = section?.grade ? `${section.grade.toUpperCase()} CLASS` : "";
  const pageIndexInSection = section ? pageNum - section.start : -1;
  const startIndex = pageIndexInSection * SLOTS_PER_PAGE;
  const studentsToDisplay = section && students.length > 0 && pageIndexInSection >= 0 ? students.slice(startIndex, startIndex + SLOTS_PER_PAGE) : [];
  return /* @__PURE__ */ jsxDEV("div", { className: `yearbook-page ${position}`, children: [
    /* @__PURE__ */ jsxDEV("div", { className: `page-number ${position}`, children: pageNum }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 17,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "page-header", children: /* @__PURE__ */ jsxDEV("h2", { children: pageTitle }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 19,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 18,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "student-grid", children: Array.from({ length: SLOTS_PER_PAGE }, (_, i) => {
      const student = studentsToDisplay[i];
      const slotIndex = startIndex + i;
      return /* @__PURE__ */ jsxDEV(
        StudentSlot,
        {
          student,
          onClick: () => onSlotClick(student, pageNum, slotIndex),
          currentUser
        },
        student?.id || i,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 26,
          columnNumber: 13
        },
        this
      );
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 21,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 16,
    columnNumber: 5
  }, this);
}
export {
  YearbookPage
};
