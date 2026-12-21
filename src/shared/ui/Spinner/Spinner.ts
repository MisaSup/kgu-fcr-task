import "./Spinner.css";
import type { Component } from "../../lib/components/types";

interface SpinnerProps {
  label?: string;
}

export const Spinner: Component<SpinnerProps> = ({ label = "Загрузка..." } = {}) => {
  return `
    <span class="spinner" role="status" aria-live="polite">
      <span class="spinner__circle" aria-hidden="true"></span>
      <span class="spinner__label">${label}</span>
    </span>
  `;
};
