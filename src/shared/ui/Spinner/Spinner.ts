import type { Component } from "../../lib/components/types";

interface SpinnerProps {
  label?: string;
}

const Spinner: Component<SpinnerProps> = (props) => {
  const label = props?.label ?? "Загрузка";

  return `
    <span class="spinner" role="status" aria-label="${label}">
      <span class="spinner__circle"></span>
    </span>
  `;
};

export default Spinner;
