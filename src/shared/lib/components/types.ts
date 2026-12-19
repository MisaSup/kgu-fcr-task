export type Component<Props extends object = Record<never, never>> = (
  props?: Props & { children?: string }
) => string;
