export type Component<P extends object = Record<string, never>> = (
  props?: P & { children?: string }
) => string;
