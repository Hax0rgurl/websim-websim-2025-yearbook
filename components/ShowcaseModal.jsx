import { jsxDEV } from "react/jsx-dev-runtime";
import React from "react";
function ShowcaseModal({
  showcase,
  slot,
  userProjects,
  currentUser,
  onClose,
  onSave,
  onDelete
}) {
  const [formData, setFormData] = useState({
    best_project_id: showcase?.project_id || "",
    best_project_title: showcase?.project_title || "",
    project_description: showcase?.project_description || ""
  });
  const [errors, setErrors] = useState({});
  const handleProjectSelect = (project) => {
    setFormData((prev) => ({
      ...prev,
      best_project_id: project.project.id,
      best_project_title: project.project.title,
      project_description: project.project.description || ""
    }));
  };
  const validateForm = () => {
    const newErrors = {};
    if (!formData.best_project_id) {
      newErrors.project = "Please select a project";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  const handleSave = async () => {
    if (!validateForm()) return;
    try {
      const showcaseData = {
        project_id: formData.best_project_id,
        project_title: formData.best_project_title,
        project_description: formData.project_description,
        project_thumbnail: `https://screenshots.websim.com/projects/${formData.best_project_id}`,
        creator_username: currentUser.username,
        page: slot?.page ?? showcase?.page,
        slot: slot?.slot ?? showcase?.slot,
        section: getSectionName(slot?.page ?? showcase?.page)
      };
      if (showcase) {
        await retryOperation(async () => {
          return await room.collection("showcase").upsert({
            id: showcase.id,
            ...showcaseData
          });
        }, 2, 1e3, 5e3);
      } else {
        await retryOperation(async () => {
          return await room.collection("showcase").upsert(showcaseData);
        }, 2, 1e3, 5e3);
      }
      onSave(formData);
    } catch (error) {
      console.error("Error saving showcase entry:", error);
    }
  };
  const handleDelete = async () => {
    if (!showcase) return;
    if (window.confirm("Are you sure you want to remove this showcase entry?")) {
      try {
        await retryOperation(async () => {
          return await room.collection("showcase").delete(showcase.id);
        }, 2, 1e3, 5e3);
        onDelete(showcase);
      } catch (error) {
        console.error("Error deleting showcase entry:", error);
      }
    }
  };
  function getSectionName(pageNum) {
    if (pageNum >= 38 && pageNum <= 40) return "Science Fair";
    if (pageNum >= 41 && pageNum <= 43) return "Competitions";
    if (pageNum >= 44 && pageNum <= 45) return "Computer Science";
    return "";
  }
  return /* @__PURE__ */ jsxDEV("div", { className: "modal-overlay", onClick: onClose, children: /* @__PURE__ */ jsxDEV("div", { className: "modal", onClick: (e) => e.stopPropagation(), children: [
    /* @__PURE__ */ jsxDEV("div", { className: "modal-header", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "modal-title", children: showcase ? "Edit Showcase Entry" : "Add Project Showcase" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 95,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "close-btn", onClick: onClose, children: "\xD7" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 98,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 94,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Select Your Project" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 102,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("div", { style: { maxHeight: "400px", overflowY: "auto", border: "1px solid var(--border)", borderRadius: "8px" }, children: [
        userProjects.length === 0 && /* @__PURE__ */ jsxDEV("div", { style: { color: "#6B7280", fontStyle: "italic", padding: "8px" }, children: "No Websim projects found." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 105,
          columnNumber: 15
        }, this),
        userProjects.map((project) => /* @__PURE__ */ jsxDEV(
          "div",
          {
            onClick: () => handleProjectSelect(project),
            style: {
              padding: "0.8rem",
              cursor: "pointer",
              borderBottom: "1px solid var(--border)",
              background: formData.best_project_id === project.project.id ? "var(--background)" : "white"
            },
            children: [
              /* @__PURE__ */ jsxDEV("strong", { children: project.project.title }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 120,
                columnNumber: 17
              }, this),
              /* @__PURE__ */ jsxDEV("div", { style: { fontSize: "0.8rem", color: "var(--text-secondary)" }, children: project.project.description }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 121,
                columnNumber: 17
              }, this)
            ]
          },
          project.project.id,
          true,
          {
            fileName: "<stdin>",
            lineNumber: 110,
            columnNumber: 15
          },
          this
        ))
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 103,
        columnNumber: 11
      }, this),
      errors.project && /* @__PURE__ */ jsxDEV("div", { className: "error", style: { color: "#e53e3e" }, children: errors.project }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 127,
        columnNumber: 30
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 101,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-group", children: [
      /* @__PURE__ */ jsxDEV("label", { className: "form-label", children: "Project Description" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 131,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV(
        "textarea",
        {
          className: "form-input",
          value: formData.project_description,
          onChange: (e) => setFormData((prev) => ({ ...prev, project_description: e.target.value })),
          maxLength: "200",
          rows: "3",
          placeholder: "Describe your project..."
        },
        void 0,
        false,
        {
          fileName: "<stdin>",
          lineNumber: 132,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDEV("div", { className: `character-counter ${formData.project_description.length > 180 ? "warning" : ""}`, children: [
        formData.project_description.length,
        "/200"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 140,
        columnNumber: 11
      }, this),
      errors.description && /* @__PURE__ */ jsxDEV("div", { className: "error", style: { color: "#e53e3e" }, children: errors.description }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 143,
        columnNumber: 34
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 130,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "form-actions", children: [
      showcase && /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: handleDelete, children: "Delete" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 148,
        columnNumber: 13
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "btn btn-secondary", onClick: onClose, children: "Cancel" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 152,
        columnNumber: 11
      }, this),
      /* @__PURE__ */ jsxDEV("button", { className: "btn btn-primary", onClick: handleSave, children: [
        showcase ? "Update" : "Add",
        " Showcase"
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 155,
        columnNumber: 11
      }, this)
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 146,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 93,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 92,
    columnNumber: 5
  }, this);
}
export {
  ShowcaseModal
};
