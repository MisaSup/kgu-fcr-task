const IpViewer = (): string => {
  return `
    <section class="ip-viewer">
      <div class="ip-viewer__result" data-ip-result>
        IP не определён
      </div>
      <button class="ip-viewer__button" type="button" data-ip-show>
        Показать IP
      </button>
    </section>
  `;
};

export default IpViewer;
