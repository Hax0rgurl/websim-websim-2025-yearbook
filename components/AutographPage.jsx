import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function AutographPage({
  pageNum,
  autographs,
  position,
  onPageClick,
  onAutographClick,
  editingAutograph,
  currentUser
}) {
  const pageAutographs = autographs.filter((a) => a.page === pageNum);
  const handleContainerClick = (e) => {
    if (e.target !== e.currentTarget) return;
    if (!onPageClick) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 100;
    const y = (e.clientY - rect.top) / rect.height * 100;
    onPageClick(pageNum, x, y);
  };
  return /* @__PURE__ */ jsxDEV("div", { className: `yearbook-page ${position}`, children: [
    /* @__PURE__ */ jsxDEV("div", { className: `page-number ${position}`, children: pageNum }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 26,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "page-header", children: /* @__PURE__ */ jsxDEV("h2", { children: "AUTOGRAPHS" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 28,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 27,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "autograph-container", onClick: handleContainerClick, title: "Click to add your signature", children: [
      pageAutographs.map((autograph) => {
        const isEditing = editingAutograph?.id === autograph.id;
        const displayData = isEditing ? editingAutograph : autograph;
        const canEdit = currentUser?.username === autograph.username;
        return /* @__PURE__ */ jsxDEV(
          "div",
          {
            className: `autograph-signature ${isEditing ? "editing" : ""}`,
            style: {
              left: `${displayData.x}%`,
              top: `${displayData.y}%`,
              color: displayData.color,
              fontSize: `${displayData.size}px`,
              fontFamily: displayData.font,
              transform: `rotate(${displayData.rotation || 0}deg)`,
              cursor: canEdit ? "pointer" : "default"
            },
            onClick: () => canEdit && onAutographClick && onAutographClick(autograph),
            title: `By ${autograph.username}${canEdit ? " (click to edit)" : ""}`,
            children: displayData.message
          },
          autograph.id,
          false,
          {
            fileName: "<stdin>",
            lineNumber: 37,
            columnNumber: 13
          },
          this
        );
      }),
      editingAutograph && !editingAutograph.id && editingAutograph.page === pageNum && /* @__PURE__ */ jsxDEV(
        "div",
        {
          className: "autograph-signature editing",
          style: {
            left: `${editingAutograph.x}%`,
            top: `${editingAutograph.y}%`,
            color: editingAutograph.color,
            fontSize: `${editingAutograph.size}px`,
            fontFamily: editingAutograph.font,
            transform: `rotate(${editingAutograph.rotation || 0}deg)`
          },
          children: editingAutograph.message
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 57,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 30,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 25,
    columnNumber: 5
  }, this);
}
export {
  AutographPage
};
