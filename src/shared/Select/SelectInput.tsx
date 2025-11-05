import React, { ReactNode } from "react";
import { SelectInputProps } from "../Input/type";
import { SelectItems } from "./SelectItems";
import FormHelperText from "../Input/formHelperText";
import { Select } from "@base-ui-components/react";
import { LuChevronDown } from "react-icons/lu";

const SelectInput = React.forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ name, children, options, helperText, id, FormHelperTextProps, ...props }, ref) => {
    // eslint-disable-next-line no-undefined
    const helperTextId = helperText && id ? `${id}-helper-text` : undefined;
    return (
      <div className="">
        <label
          htmlFor=""
          className="text-xs dark:text-blue-500 text-brand-primary/80 font-semibold"
        >
          {props.label}
        </label>

        <Select.Root
          items={options}
          className={` border rounded-sm py-1 px-2 text-xs  bg-transparent dark:text-white/80 text-text-sub peer focus:outline-hidden w-full  ${props.className}`}
          name={name}
          id={id}
          actionsRef={ref}
          {...props}
        >
          <Select.Trigger className="flex h-10 min-w-36 items-center hover:dark:bg-transparent focus:dark:bg-transparent justify-between gap-3 rounded-md border border-gray-200 pr-3 pl-3.5 text-base text-gray-900 select-none hover:bg-gray-100  focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-blue-800 data-[popup-open]:bg-gray-100 cursor-default">
            <Select.Value className="dark:text-white text-sm" />
            <Select.Icon className="flex">
              <LuChevronDown />
            </Select.Icon>
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner className="outline-none select-none z-10" sideOffset={2}>
              <Select.Popup className="group origin-[var(--transform-origin)] bg-clip-padding rounded-md bg-[canvas] text-gray-900 shadow-lg shadow-gray-200 outline  outline-gray-200 transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[side=none]:data-[ending-style]:transition-none data-[starting-style]:scale-90 data-[starting-style]:opacity-0 data-[side=none]:data-[starting-style]:scale-100 data-[side=none]:data-[starting-style]:opacity-100 data-[side=none]:data-[starting-style]:transition-none dark:shadow-none dark:outline-gray-300 dark:bg-neutral-black  dark:text-neutral-white">
                <Select.ScrollUpArrow className="top-0 z-[1] flex h-4 w-full cursor-default items-center justify-center rounded-md bg-[canvas] text-center text-xs before:absolute data-[side=none]:before:top-[-100%] before:left-0 before:h-full before:w-full before:content-['']" />
                <Select.List className="relative py-1 scroll-py-6 overflow-y-auto max-h-[var(--available-height)]">
                  {Array.isArray(options) &&
                    options?.map((option) => {
                      return (
                        <Select.Item
                          className="grid min-w-[var(--anchor-width)] duration-200 cursor-default *:whitespace-nowrap grid-cols-[0.75rem_1fr] items-center gap-2 py-2 pr-4 pl-2.5 text-sm leading-4 outline-none select-none group-data-[side=none]:min-w-[calc(var(--anchor-width)+1rem)] group-data-[side=none]:pr-12 group-data-[side=none]:text-base group-data-[side=none]:leading-4 data-[highlighted]:relative data-[highlighted]:z-0 data-[highlighted]:text-gray-50 data-[highlighted]:before:absolute data-[highlighted]:before:inset-x-1 data-[highlighted]:before:inset-y-0 data-[highlighted]:before:z-[-1] data-[highlighted]:before:rounded-sm data-[highlighted]:before:bg-brand-primary pointer-coarse:py-2.5 pointer-coarse:text-[0.925rem]"
                          value={option.value}
                          key={`${option.label}-select-${option.value}`}
                        >
                       <Select.ItemText className="col-start-2">{option.label}</Select.ItemText>
                        </Select.Item>
                      );
                    })}
                  {children as ReactNode}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>

        {helperText && (
          <FormHelperText id={helperTextId} {...FormHelperTextProps}>
            {helperText}
          </FormHelperText>
        )}
      </div>
    );
  }
);

export default SelectInput;
