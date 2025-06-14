import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function ContentsPage({ onSectionClick, sections }) {
  const contentsList = Object.entries(sections).map(([name, details]) => ({
    title: name,
    page: details.start === details.end ? details.start : `${details.start}-${details.end}`
  }));
  return /* @__PURE__ */ jsxDEV("div", { className: "contents-page", children: [
    /* @__PURE__ */ jsxDEV("h2", { className: "contents-header", children: "WEBSIM CLASS OF 2025" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 11,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "editors-note", children: [
      /* @__PURE__ */ jsxDEV("h3", { children: "A Message from the Editors" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 13,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("p", { children: "This book highlights the great achievements of Websim users who have joined before June 1st, 2025. Claim your spot in the yearbook. Choose your photo, username, nickname, quote, and best project to give everybody an idea of who you are." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 14,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "table-of-contents", children: [
      /* @__PURE__ */ jsxDEV("h3", { children: "TABLE OF CONTENTS" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 21,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV("ul", { className: "contents-list", children: contentsList.map((item, index) => /* @__PURE__ */ jsxDEV(
        "li",
        {
          className: "contents-item",
          onClick: () => onSectionClick(item.title),
          children: [
            /* @__PURE__ */ jsxDEV("span", { children: item.title }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 29,
              columnNumber: 15
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: item.page }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 30,
              columnNumber: 15
            }, this)
          ]
        },
        index,
        true,
        {
          fileName: "<stdin>",
          lineNumber: 24,
          columnNumber: 13
        },
        this
      )) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 22,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 20,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 10,
    columnNumber: 5
  }, this);
}
export {
  ContentsPage
};
