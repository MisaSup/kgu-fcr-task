export type Component<Props = Record<string, never>> = (
  props?: Props & {
    children?: string;
  }
) => string;
