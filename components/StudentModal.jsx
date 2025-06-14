import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect } from "react";
import { room, retryOperation, isoToDate, getGradeFromJoinDate } from "../utils.js";
import { SLOTS_PER_PAGE } from "../constants.js";
function StudentModal({ student, slot, userProjects, currentUser, joinDateFromApi, onClose, onSave, onDelete }) {
  const initialJoinDate = student?.join_date || joinDateFromApi || currentUser?.created_at || "";
  const [formData, setFormData] = useState({
    name: student?.name || currentUser?.username || "",
    nickname: student?.nickname || "",
    grade: student?.grade || "",
    quote: student?.quote || "",
    photo_url: student?.photo_url || (currentUser?.username ? `https://images.websim.com/avatar/${currentUser.username}` : ""),
    best_project_id: student?.best_project_id || "",
    best_project_title: student?.best_project_title || "",
    project_grade: student?.project_grade || "A",
    join_date: initialJoinDate
  });
  const [errors, setErrors] = useState({});
  useEffect(() => {
    const grade = getGradeFromJoinDate(initialJoinDate);
    setFormData((prev) => ({ ...prev, grade: grade || "" }));
  }, [initialJoinDate]);
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: null }));
  };
  const handleProjectSelect = (project) => {
    setFormData((prev) => ({
      ...prev,
      best_project_id: project.project.id,
      best_project_title: project.project.title
    }));
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.grade) newErrors.grade = "Unable to determine grade.";
    if (!formData.quote.trim()) newErrors.quote = "Quote is required";
    else if (formData.quote.length > 50) newErrors.quote = "Quote must be 50 characters or less";
    if (!formData.photo_url) newErrors.photo = "Photo is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSave = async () => {
    if (!validateForm()) return;
    try {
      const studentData = {
        ...formData,
        page: slot?.page ?? student?.page,
        slot: slot?.slot ?? student?.slot
      };
      if (student?.id) {
        studentData.id = student.id;
      }
      await retryOperation(() => room.collection("student").upsert(studentData));
      onSave(studentData);
    } catch (error) {
      console.error("Error saving entry:", error);
    }
  };
  const handleDelete = async () => {
    if (!student) return;
    if (window.confirm("Are you sure you want to remove this entry?")) {
      try {
        await retryOperation(() => room.collection("student").delete(student.id));
        onDelete(student);
      } catch (error) {
        console.error("Error deleting entry:", error);
      }
    }
  };
  return /* @__PURE__ */ jsxDEV("div", { className: "modal-overlay", onClick: onClose, children: /* @__PURE__ */ jsxDEV("div", { className: "modal", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxDEV("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "modal-title", children: student ? "Edit Entry" : "Add Entry" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 83,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "close-btn", onClick: onClose, children: "\xD7" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 84,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 82,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { children: [
      "Join Date: ",
      /* @__PURE__ */ jsxDEV("b", { children: isoToDate(formData.join_date) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 86,
        columnNumber: 25
      }, this),
      " (",
      /* @__PURE__ */ jsxDEV("b", { children: formData.grade }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 86,
        columnNumber: 65
      }, this),
      ")"
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 86,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Username" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 88,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("input", { type: "text", className: "form-input", value: formData.name, disabled: true }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 89,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 87,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Nickname" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 92,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("input", { type: "text", className: "form-input", value: formData.nickname, onChange: (e) => handleInputChange("nickname", e.target.value), maxLength: "25" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 93,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 91,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Best Project" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 96,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { maxHeight: "150px", overflowY: "auto", border: "1px solid var(--border)", borderRadius: "8px" }, children: userProjects.map((p) => /* @__PURE__ */ jsxDEV("div", { onClick: () => handleProjectSelect(p), style: { padding: "0.5rem", cursor: "pointer", background: formData.best_project_id === p.project.id ? "var(--background)" : "transparent" }, children: p.project.title }, p.project.id, false, {
        fileName: "<stdin>",
        lineNumber: 99,
        columnNumber: 18
      }, this)) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 97,
        columnNumber: 12
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 95,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Yearbook Quote" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 106,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("textarea", { className: "form-input", value: formData.quote, onChange: (e) => handleInputChange("quote", e.target.value), maxLength: "50", rows: "2" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 107,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { className: "character-counter", children: [
        formData.quote.length,
        "/50"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 108,
        columnNumber: 11
      }, this),
      errors.quote && /* @__PURE__ */ jsxDEV("div", { className: "error", children: errors.quote }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 109,
        columnNumber: 28
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 105,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-actions", children: [
      student && /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: handleDelete, children: "Delete" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 112,
        columnNumber: 23
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: onClose, children: "Cancel" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 113,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "btn btn-primary", onClick: handleSave, children: student ? "Update" : "Add" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 114,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 111,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 81,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 80,
    columnNumber: 5
  }, this);
}
export {
  StudentModal
};
