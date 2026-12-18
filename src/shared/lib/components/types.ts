export type Component<Props extends object = object> =
  (props?: Props & { children?: string }) => string;
