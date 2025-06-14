import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
import { AUTOGRAPH_FONTS } from "../constants.js";
function AutographEditControls({ autograph, onChange, onSave, onCancel, onDelete }) {
  if (!autograph) return null;
  const handleChange = (field, value) => {
    onChange({ ...autograph, [field]: value });
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "modal-overlay", children: /* @__PURE__ */ jsxDEV("div", { className: "modal", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxDEV("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "modal-title", children: autograph.id ? "Edit Autograph" : "Create Autograph" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 15,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "close-btn", onClick: onCancel, children: "\xD7" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 16,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 14,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Message" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 20,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "textarea",
        {
          className: "form-input",
          value: autograph.message,
          onChange: (e) => handleChange("message", e.target.value),
          maxLength: "100",
          rows: "2"
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 21,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 19,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }, children: [
      /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Font" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 32,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("select", { className: "form-input", value: autograph.font, onChange: (e) => handleChange("font", e.target.value), children: AUTOGRAPH_FONTS.map((font) => /* @__PURE__ */ jsxDEV("option", { value: font, children: font }, font, false, {
          fileName: "<stdin>",
          lineNumber: 34,
          columnNumber: 44
        }, this)) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 33,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 31,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Color" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 38,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("input", { type: "color", className: "form-input", style: { height: "45px", padding: "4px" }, value: autograph.color, onChange: (e) => handleChange("color", e.target.value) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 39,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 37,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: [
          "Size (",
          autograph.size,
          "px)"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 42,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("input", { type: "range", className: "form-input", min: "12", max: "48", value: autograph.size, onChange: (e) => handleChange("size", parseInt(e.target.value, 10)) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 43,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 41,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
        /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: [
          "Rotation (",
          autograph.rotation,
          "\xB0)"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 46,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("input", { type: "range", className: "form-input", min: "-45", max: "45", value: autograph.rotation, onChange: (e) => handleChange("rotation", parseInt(e.target.value, 10)) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 47,
          columnNumber: 13
        }, this)
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 45,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 30,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-actions", children: [
      autograph.id && /* @__PURE__ */ jsxDEV("button", { className: "btn", style: { background: "#e53e3e", color: "white" }, onClick: () => onDelete(autograph), children: "Delete" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 52,
        columnNumber: 28
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: onCancel, children: "Cancel" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 53,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "btn btn-primary", onClick: () => onSave(autograph), children: "Save" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 54,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 51,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 13,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 12,
    columnNumber: 5
  }, this);
}
export {
  AutographEditControls
};
