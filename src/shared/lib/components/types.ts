export type ComponentProps = {
  children?: string;
};

export type Component<P extends object = object> = (
  props?: P & ComponentProps,
) => string;