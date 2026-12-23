export type ComponentProps<P = Record<string, never>> = P & {
  children?: string;
};

export type Component<P = Record<string, never>> = (
  props?: ComponentProps<P>,
) => string;
