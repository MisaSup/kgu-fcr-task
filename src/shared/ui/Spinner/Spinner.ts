
import type { Component } from "../../lib/components/types.js";

const Spinner: Component = () => {
  return `
    <span class="spinner" role="status" aria-label="Загрузка">
      <span class="spinner__circle"></span>
    </span>
  `;
};

export default Spinner;
