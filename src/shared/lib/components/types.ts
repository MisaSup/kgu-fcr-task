export type Component<Props = object> = (
  props: Props & { children?: string }
) => string;
