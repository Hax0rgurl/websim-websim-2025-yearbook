import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function AdminControls({ onClear, onReorganize }) {
  return /* @__PURE__ */ jsxDEV("div", { style: { position: "absolute", top: "30px", right: "30px", zIndex: 1212, display: "flex", flexDirection: "column", gap: "10px", alignItems: "flex-end" }, children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        className: "btn btn-secondary",
        style: { padding: "0.6rem 1.4rem", background: "#f59e0b", color: "white", fontWeight: "bold", border: "2px solid #b91c1c" },
        title: "Re-organize yearbook entries",
        onClick: onReorganize,
        children: "RE-ORGANIZE YEARBOOK"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 6,
        columnNumber: 13
      },
      this
    ),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        className: "btn btn-secondary",
        style: { padding: "0.6rem 1.4rem", background: "#e53e3e", color: "white", fontWeight: "bold", border: "2px solid #b91c1c" },
        title: "Clear all yearbook slots",
        onClick: onClear,
        children: "CLEAR YEARBOOK"
      },
      void 0,
      false,
      {
        fileName: "<stdin>",
        lineNumber: 14,
        columnNumber: 13
      },
      this
    )
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 5,
    columnNumber: 9
  }, this);
}
export {
  AdminControls
};
