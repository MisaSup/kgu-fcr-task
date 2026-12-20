// src/widgets/IpViewer/IpViewer.ts
var IpViewer = () => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>
        IP \u0435\u0449\u0451 \u043D\u0435 \u0437\u0430\u0433\u0440\u0443\u0436\u0435\u043D
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        \u041F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043C\u043E\u0439 IP
      </button>
    </section>
  `;
};
var IpViewer_default = IpViewer;

// src/App.ts
var App = () => {
  return `
    <main class="app">
      <h1 class="app__title">\u041C\u043E\u0439 IP</h1>
      ${IpViewer_default()}
    </main>
  `;
};
var App_default = App;

// src/shared/ui/Spinner/Spinner.ts
var Spinner = () => {
  return `
    <span class="spinner" role="status" aria-label="\u0417\u0430\u0433\u0440\u0443\u0437\u043A\u0430">
      <span class="spinner__circle"></span>
    </span>
  `;
};
var Spinner_default = Spinner;

// src/entities/ip/api/getIpApi.ts
var IP_API_URL = "https://api.ipify.org?format=json";
var getIpApi = async () => {
  const response = await fetch(IP_API_URL);
  if (!response.ok) {
    throw new Error(`\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441 (\u0441\u0442\u0430\u0442\u0443\u0441 ${response.status})`);
  }
  const data = await response.json();
  if (typeof data.ip !== "string") {
    throw new Error("\u041D\u0435\u043A\u043E\u0440\u0440\u0435\u043A\u0442\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 API");
  }
  return data.ip;
};

// src/index.ts
var setupIpViewer = (root) => {
  const button = root.querySelector("[data-ip-show]");
  const result = root.querySelector("[data-ip-result]");
  if (!button || !result) {
    return;
  }
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result_error");
    result.innerHTML = Spinner_default();
    try {
      const ip = await getIpApi();
      result.textContent = ip;
    } catch (error) {
      console.error(error);
      result.classList.add("ip-viewer__result_error");
      result.textContent = "\u041D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043F\u043E\u043B\u0443\u0447\u0438\u0442\u044C IP-\u0430\u0434\u0440\u0435\u0441. \u041F\u043E\u043F\u0440\u043E\u0431\u0443\u0439\u0442\u0435 \u0435\u0449\u0451 \u0440\u0430\u0437.";
    } finally {
      button.disabled = false;
    }
  });
};
var render = () => {
  const appRoot = document.querySelector("#app");
  if (!appRoot) {
    return;
  }
  appRoot.innerHTML = App_default();
  setupIpViewer(appRoot);
};
window.onload = render;
