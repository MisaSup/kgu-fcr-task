
export type Component<Props = Record<string, unknown>> = (
  props?: Props & { children?: string }
) => string;
