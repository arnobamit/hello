"use client";

interface InputProps {
  label: string;
  type: string;
  register: any;
  error?: string;
}

export default function Input({ label, type, register, error }: InputProps) {
  return (
    <div style={{ marginBottom: "15px", textAlign: "left" }}>
      <label style={{ 
        display: "block", 
        fontWeight: "bold", 
        marginBottom: "5px",
        color: "#333",
        fontSize: "0.9rem" 
      }}>
        {label}
      </label>
      <input
        type={type}
        {...register}
        style={{
          width: "100%",
          padding: "10px",
          borderRadius: "6px",
          border: error ? "1px solid #e63946" : "1px solid #ccc",
          fontSize: "1rem",
          outline: "none",
          boxSizing: "border-box",
          color: "black"
        }}
      />
      {error && (
        <p style={{ color: "#e63946", fontSize: "0.8rem", marginTop: "5px" }}>
          {error}
        </p>
      )}
    </div>
  );
}