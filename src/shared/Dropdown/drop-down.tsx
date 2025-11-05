import React, { ReactNode } from "react";
import { Menu } from "@headlessui/react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FaEllipsisH } from "react-icons/fa";
import { Popover } from "@base-ui-components/react";

interface ILinks {
  href: string;
  label: string;
}
type DropDownProps = {
  // eslint-disable-next-line react/no-unused-prop-types
  links: ILinks[] | string;
  labelStyle?: string;
  buttonStyle?: string;
  triggerEl?: ReactNode;
  title?: string;
};

export const DropDown = ({ links, labelStyle, buttonStyle, triggerEl, title }: DropDownProps) => {
  const [active, setActive] = React.useState<boolean>(true);
  const { t } = useTranslation();

  return (
    <Popover.Root>
      <Popover.Trigger
        onClick={() => {
          return setActive(!active);
        }}
        className={`"font-medium outline-hidden  cursor-pointer relative z-50 flex justify-between  gap-2 items-center " ${buttonStyle}`}
      >
        {triggerEl ?? <FaEllipsisH />}
      </Popover.Trigger>
      <Popover.Portal>
        {/* check if type is sring or  array */}
        <Popover.Positioner>
          <Popover.Popup className="bg-white origin-[var(--transform-origin)] py-2 px-3 min-w-28 rounded shadow-sm shadow-gray-500/40 dark:bg-neutral-black duration-300">
            <Popover.Title>{title}</Popover.Title>
            {typeof links !== "string" ? (
              links.map((link) => {
                return (
                  /* Use the `active` state to conditionally style the active item. */
                  <div key={link.href + link.label} className=" group duration-200">
                    <NavLink
                      to={link.href}
                      className={`${"  group-hover:text-brand-primary/80 duration-200  font-normal text-sm hover:underline-0  dark:text-white/80"} `}
                    >
                      {link.label}
                    </NavLink>
                  </div>
                );
              })
            ) : (
              <Menu.Item className={`${labelStyle || ""} font-normal text-sm hover:underline-0`} as="article">
                {t(links)}
              </Menu.Item>
            )}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
};
