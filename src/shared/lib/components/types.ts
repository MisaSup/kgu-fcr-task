export type Component<P = object> = (
  props?: P & { children?: string | Component[] },
) => string;
