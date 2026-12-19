import type { Component } from "../../lib/components/types";
import "./Spinner.css";

export const Spinner: Component = () => `
  <span class="spinner" aria-hidden="true"></span>
  <span>Загрузка...</span>
`;
