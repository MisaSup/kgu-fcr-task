import { Tooltip, type TooltipProps } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";
import type { ReactNode } from "react";

export interface HintProps extends Omit<TooltipProps, "label" | "children"> {
  label: ReactNode;
  children?: ReactNode;
}

export function Hint({
  label,
  children,
  withArrow = true,
  multiline = true,
  maw = 260,
  ...rest
}: HintProps) {
  return (
    <Tooltip label={label} withArrow={withArrow} multiline={multiline} maw={maw} {...rest}>
      {children ?? <IconInfoCircle size={16} />}
    </Tooltip>
  );
}
