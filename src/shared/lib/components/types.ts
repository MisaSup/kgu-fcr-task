export type Component<Props = {}> = (
  props?: Props & { children?: string }
) => string;