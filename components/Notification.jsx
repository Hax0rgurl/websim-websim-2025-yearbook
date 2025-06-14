import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useEffect } from "react";
function Notification({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3e3);
    return () => clearTimeout(timer);
  }, [onClose]);
  return /* @__PURE__ */ jsxDEV("div", { className: `notification ${type}`, children: message }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 10,
    columnNumber: 9
  }, this);
}
export {
  Notification
};
