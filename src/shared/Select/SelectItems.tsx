import React from "react";
import { Select } from "@base-ui-components/react";
import { BiCheck } from "react-icons/bi";
import { SelectItemProps } from "./types";

export const SelectItems: React.FC<SelectItemProps & { value: string | number }> = ({
  
  className,
  children,
  value,
}) => {
  return (
    <Select.Item
      value={value}
      date-selected
      date-highlighted
      className={`${className} text-sm min-h-auto bg-neutral-white hover:bg-brand-primary py-5 h-10 focus:bg-border-primary`}
    >
      <Select.ItemIndicator className="col-start-1">
        <BiCheck className="size-3" />
      </Select.ItemIndicator>
      <Select.ItemText className="col-start-2">{children}</Select.ItemText>
    </Select.Item>
  );
};
