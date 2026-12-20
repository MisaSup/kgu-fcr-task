export type ComponentProps<P = Record<never, never>> = P & {
  children?: string;
};

export type Component<P = Record<never, never>> = [keyof P] extends [never]
  ? (props?: ComponentProps<P>) => string
  : (props: ComponentProps<P>) => string;
