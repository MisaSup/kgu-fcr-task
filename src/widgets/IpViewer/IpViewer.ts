import "./IpViewer.css";
import { Spinner } from "../../shared/ui/Spinner/Spinner";
import { getIpApi } from "../../entities/ip/api/getIpApi";
import type { Component } from "../../shared/lib/components/types";
export const IpViewer: Component = () =>
  '<section class="panel"><h1>Мой IP</h1><output>Внешний адрес сети</output><button>Показать мой IP</button></section>';
export function connectViewer() {
  const button = document.querySelector("button")!;
  const result = document.querySelector("output")!;
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("error");
    result.innerHTML = Spinner();
    try {
      result.textContent = await getIpApi();
    } catch {
      result.classList.add("error");
      result.textContent = "Не удалось узнать IP. Попробуйте ещё раз.";
    } finally {
      button.disabled = false;
    }
  });
}
