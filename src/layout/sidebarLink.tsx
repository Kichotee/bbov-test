// import classNames from "classnames";
import React from "react";
// eslint-disable-next-line import/no-extraneous-dependencies
import styled from "styled-components";
import { Link, useLocation, LinkProps } from "react-router-dom";
// import { IRoleObject } from "@/utils/constants";

type ModifiedLinkProps = {
  isActive?: boolean;
  isChildren?: boolean;
} & LinkProps;



type ILink = {
  key: string;
  label: string;
  path: string;
  icon: React.ReactNode;
  // allowedRoles: IRoleObject[keyof IRoleObject][];
};
type ISidebarProps = {
  link: ILink;
};

function SidebarLink({ link }: ISidebarProps) {
  const { pathname } = useLocation();
  return (
    <Link
      to={link.path}
      className={` ${
        pathname === link.path
          ? " bg-brand-primary/10 text-brand-primary dark:border-white dark:text-white/80 border rounded-md  "
          : `text-text-sub  dark:text-white/80 rounded-sm hover:bg-grey-100/10`
      }    flex items-center  gap-4  duration-200   pl-8 py-2 text-[14px] leading-[150%] `}
    >
      <span className="">{link.icon}</span>
      <span className="  lg:flex">{link.label}</span>
    </Link>
  );
}

export default SidebarLink;
