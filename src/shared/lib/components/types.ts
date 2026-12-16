export type ComponentProps<P = object> = P & {
  children?: string;
};

export type Component<P = object> = (props?: ComponentProps<P>) => string;
