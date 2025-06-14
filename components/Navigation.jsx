import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useMemo } from "react";
function Navigation({ currentPage, totalPages, onFlip, onJump }) {
  const pageIndicator = useMemo(() => {
    if (currentPage === 0) return "Cover";
    if (currentPage === 1) return "Contents";
    const isSinglePageView = window.innerWidth <= 700;
    if (isSinglePageView) return `Page ${currentPage} of ${totalPages}`;
    const startPage = Math.floor(currentPage / 2) * 2;
    return `Pages ${startPage}-${startPage + 1} of ${totalPages}`;
  }, [currentPage, totalPages]);
  return /* @__PURE__ */ jsxDEV("div", { className: "navigation", children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        className: "nav-btn",
        onClick: () => onFlip("prev"),
        disabled: currentPage === 0,
        children: "\u2190 Previous"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 15,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        className: "nav-btn contents-btn",
        onClick: () => onJump(1),
        children: "Contents"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 22,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "page-indicator", children: pageIndicator }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 28,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        className: "nav-btn",
        onClick: () => onFlip("next"),
        disabled: currentPage >= totalPages - 1,
        children: "Next \u2192"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 31,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 14,
    columnNumber: 9
  }, this);
}
export {
  Navigation
};
