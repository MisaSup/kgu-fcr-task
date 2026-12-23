import type { Component } from '../../lib/components/types';
import './Spinner.css';

const Spinner: Component = () => `
  <span class="spinner" role="status" aria-label="Загрузка IP-адреса"></span>
`;
export default Spinner;
