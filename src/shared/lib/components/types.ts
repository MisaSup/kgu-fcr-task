export type Children = Component[];

export type ComponentProps = {
    children?: Children;
};

/**
 * Компонент — это функция, которая принимает пропсы
 * и возвращает строку с HTML.
 */
export type Component<P = Record<string, never>> = (props: P & ComponentProps) => string;
