import type { Component } from "../../shared/lib/components/types";

interface IpViewerProps {
  initialText?: string;
  buttonText?: string;
}

const IpViewer: Component<IpViewerProps> = (props) => {
  const initialText = props?.initialText ?? "Нажмите кнопку, чтобы узнать IP";
  const buttonText = props?.buttonText ?? "Показать мой IP";

  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>
        ${initialText}
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        ${buttonText}
      </button>
    </section>
  `;
};

export default IpViewer;
