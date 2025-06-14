import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function StudentPreviewModal({ student, onClose }) {
  if (!student) return null;
  const handleProjectClick = (e, projectId) => {
    if (projectId) {
      e.stopPropagation();
      window.open(`https://websim.com/p/${projectId}`, "_blank");
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "modal-overlay", onClick: onClose, children: /* @__PURE__ */ jsxDEV("div", { className: "modal", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxDEV("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "modal-title", children: [
        student.name,
        "'s Profile"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 17,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "close-btn", onClick: onClose, children: "\xD7" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 18,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 16,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "flex", gap: "2rem", padding: "1rem" }, children: [
      /* @__PURE__ */ jsxDEV("img", { src: student.photo_url, alt: student.name, style: { width: "200px", borderRadius: "8px", border: "2px solid var(--accent)", objectFit: "cover", aspectRatio: "3/4" } }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 21,
        columnNumber: 21
      }, this),
      /* @__PURE__ */ jsxDEV("div", { children: [
        /* @__PURE__ */ jsxDEV("h3", { style: { fontFamily: "'Audiowide', cursive", color: "var(--accent)" }, children: student.nickname ? `${student.name} (${student.nickname})` : student.name }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 23,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("p", { children: student.grade }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 26,
          columnNumber: 25
        }, this),
        /* @__PURE__ */ jsxDEV("blockquote", { style: { borderLeft: "4px solid var(--secondary)", paddingLeft: "1rem", margin: "1rem 0", fontStyle: "italic" }, children: [
          '"',
          student.quote,
          '"'
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 27,
          columnNumber: 25
        }, this),
        student.best_project_title && /* @__PURE__ */ jsxDEV("div", { onClick: (e) => handleProjectClick(e, student.best_project_id), style: { cursor: "pointer" }, children: [
          /* @__PURE__ */ jsxDEV("h4", { children: "Featured Project" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 32,
            columnNumber: 33
          }, this),
          /* @__PURE__ */ jsxDEV("p", { style: { color: "var(--secondary)" }, children: student.best_project_title }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 33,
            columnNumber: 33
          }, this)
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 31,
          columnNumber: 29
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 22,
        columnNumber: 21
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 20,
      columnNumber: 17
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-actions", children: /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: onClose, children: "Close" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 39,
      columnNumber: 21
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 38,
      columnNumber: 18
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 15,
    columnNumber: 13
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 14,
    columnNumber: 9
  }, this);
}
export {
  StudentPreviewModal
};
