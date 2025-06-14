import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function AutographPage({ pageNum, autographs, position }) {
  const pageAutographs = autographs.filter((a) => a.page === pageNum);
  return /* @__PURE__ */ jsxDEV("div", { className: `yearbook-page ${position}`, children: [
    /* @__PURE__ */ jsxDEV("div", { className: `page-number ${position}`, children: pageNum }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 10,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "page-header", children: /* @__PURE__ */ jsxDEV("h2", { children: "AUTOGRAPHS" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 12,
      columnNumber: 17
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 11,
      columnNumber: 13
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "autograph-container", children: pageAutographs.map((autograph) => /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "autograph-signature",
        style: {
          left: `${autograph.x}%`,
          top: `${autograph.y}%`,
          color: autograph.color,
          fontSize: `${autograph.size}px`,
          fontFamily: autograph.font,
          transform: `rotate(${autograph.rotation || 0}deg)`
        },
        title: `By ${autograph.username}`,
        children: autograph.message
      },
      autograph.id,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 16,
        columnNumber: 21
      },
      this
    )) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 14,
      columnNumber: 13
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 9,
    columnNumber: 9
  }, this);
}
export {
  AutographPage
};
