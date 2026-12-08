export type Component<P = void> = P extends void
  ? (props?: { children?: string }) => string
  : (props: P & { children?: string }) => string;
