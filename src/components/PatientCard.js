import React from "react";

// 🔥 Highlight Function
const highlightText = (text, search) => {
  if (!search) return text;

  const regex = new RegExp(`(${search})`, "gi");
  const parts = text.split(regex);

  return parts.map((part, index) =>
    part.toLowerCase() === search.toLowerCase() ? (
      <span key={index} style={{ backgroundColor: "yellow" }}>
        {part}
      </span>
    ) : (
      part
    )
  );
};

const PatientCard = React.memo(({ patient, handleSelect, search }) => {
  console.log("Child Rendered");

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "10px",
        margin: "10px 0",
        cursor: "pointer"
      }}
      onClick={() => handleSelect(patient)}
    >
      <p>
        <strong>Name:</strong>{" "}
        {highlightText(patient.name, search)}
      </p>

      <p>
        <strong>Email:</strong>{" "}
        {highlightText(patient.email, search)}
      </p>

      <p><strong>Phone:</strong> {patient.phone}</p>
      <p><strong>Hospital:</strong> {patient.company.name}</p>
    </div>
  );
});

export default PatientCard;