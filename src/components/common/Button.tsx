
import React from "react";
import styles from "../../styles/Buttons.module.css";
import { Pencil, Trash2, Plus, X } from "lucide-react";

type ButtonProps = {
  text?: string;
  icon?: "add" | "edit" | "delete" | "cancel";
  variant?: "primary" | "secondary" | "danger" | "cancel";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export default function Button({
  text,
  icon,
  variant = "primary",
  onClick,
  type = "button",
}: ButtonProps) {
  const renderIcon = () => {
    switch (icon) {
      case "add":
        return <Plus size={16} />;
      case "edit":
        return <Pencil size={16} />;
      case "delete":
        return <Trash2 size={16} />;
      case "cancel":
        return <X size={16} />;
      default:
        return null;
    }
  };

  // Determina si el botón solo tiene ícono
  const isIconOnly = !text && icon;

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.btn} ${styles[variant]} ${
        isIconOnly ? styles.iconCircle : ""
      }`}
    >
      {renderIcon()}
      {text && <span style={{ marginLeft: icon ? "6px" : "0" }}>{text}</span>}
    </button>
  );
}
