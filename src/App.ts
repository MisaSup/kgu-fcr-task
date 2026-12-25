import { IpViewer } from "./widgets/IpViewer/IpViewer";

export function App(): string {
  return `
    <main class="page">
      ${IpViewer({
        title: "Мой IP",
        children: "Узнайте, какой IP-адрес видят сайты при вашем подключении.",
      })}
    </main>
  `;
}
