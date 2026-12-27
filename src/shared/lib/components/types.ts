export type Component<Props extends object = Record<string, never>> = (
  props?: Props & { children?: string }
) => string;