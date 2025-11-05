import * as React from "react";
import { cva } from "class-variance-authority";
// import {  } from "./type";
import { classVariable } from "@/utils/merge-class";
import { ButtonProps } from "./type";
// import { ButtonProps } from "@/types";

export const buttonVariants = cva(
  "active:scale-95 inline-flex items-center cursor-pointer  !duration-150 justify-center rounded-md font-medium transition-colors focus:outline-none  dark:hover:text-slate-100 disabled:opacity-50 disabled:pointer-events-none dark:focus:ring-offset-slate-900 data-[state=open]:bg-slate-100 dark:data-[state=open]:bg-slate-800",
  {
    variants: {
      variant: {
        default: "bg-slate-900 text-white hover:bg-slate-700 dark:bg-slate-50 dark:text-slate-900",
        outlined:
          "bg-transparent border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100",
        // link: "bg-transparent dark:bg-transparent underline-offset-4 hover:underline text-slate-900 dark:text-slate-100 hover:bg-transparent dark:hover:bg-transparent",
        text: "bg-transparent text-white",
        contained: "bg-brand-primary  text-neutral-white",
      },
      rounded: {
        true: " rounded-full",
      },
      size: {
        // default: "h-10 py-2 px-4",
        small: "h-9 px-2 rounded-md text-xs",
        medium: "h-11 px-4 rounded-md text-sm",
        large: "h-13 px-8 py-3 rounded-md text-base",
      },
      themeColor: {
        primary: "bg-brand-primary text-neutral-bg",
        secondary: "bg-brand-secondary text-neutral-white",
        success: "bg-success-100 text-neutral-white",
        error: "bg-critical text-error",
        tietary: "bg-brand-tietary text-neutral-white",
        default: "bg-brand-default",
        border: " bg-neutral-border text-neutral-white",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "text",
      size: "medium",
      // color: "primary",
      themeColor: "primary",
      rounded: false,
    },
    compoundVariants: [
      {
        variant: "text",
        themeColor: "primary",
        class: "bg-transparent hover:bg-brand-primary",
      },
      {
        variant: "text",
        themeColor: "secondary",
        class:
          "bg-transparent hover:bg-brand-secondary text-brand-secondary hover:text-neutral-white",
      },
      {
        variant: "text",
        themeColor: "tietary",
        class: "bg-transparent hover:bg-brand-tietary text-brand-tietary hover:text-neutral-white",
      },
      {
        variant: "contained",
        themeColor: "primary",
        class: "bg-brand-primary hover:bg-opacity-20 duration-200 text-neutral-bg",
      },
      {
        variant: "contained",
        themeColor: "secondary",
        class:
          "bg-brand-secondary hover:bg-[#106898]  text-neutral-bg dark:hover:bg-opacity-100 dark:focus:ring-offset-color:white",
      },
      {
        variant: "text",
        themeColor: "success",
        class: "bg-transparent text-success-100 hover:bg-success-50 hover:bg-opacity-30",
      },
      {
        variant: "outlined",
        themeColor: "success",
        class:
          "bg-transparent text-success-100 hover:bg-success-50 hover:bg-opacity-30 border-success-100",
      },
      {
        variant: "contained",
        themeColor: "success",
        class: "bg-success-100 text-white hover:bg-opacity-70",
      },
      {
        variant: "text",
        themeColor: "error",
        class: "bg-transparent text-error-critical hover:bg-error-50 hover:bg-opacity-30",
      },
      {
        variant: "outlined",
        themeColor: "error",
        class:
          "bg-transparent text-error-critical border-error-critical hover:bg-error-50 hover:bg-opacity-30",
      },
      {
        variant: "contained",
        themeColor: "error",
        class: "bg-error-critical text-white hover:bg-opacity-70",
      },
      {
        variant: "outlined",
        themeColor: "secondary",
        class:
          "hover:bg-opacity-50 bg-transparent text-brand-secondary text-opacity-100 hover:text-neutral-white dark:hover:bg-opacity-50 border border-brand-secondary hover:bg-brand-secondary hover:border-opacity-70 dark:border-brand-secondary dark:text-neutral-white",
      },
      {
        variant: "outlined",
        themeColor: "border",
        class:
          "hover:bg-opacity-50 bg-transparent text-shade-100 text-opacity-100 hover:text-shade-50 dark:hover:bg-opacity-50 border border-brand-secondary hover:bg-neutral-border hover:border-opacity-70 dark:border-brand-secondary dark:text-neutral-white",
      },
      {
        variant: "outlined",
        themeColor: "primary",
        class:
          "hover:bg-opacity-50 bg-transparent text-brand-primary hover:text-neutral-white dark:hover:bg-opacity-50 border border-brand-primary hover:bg-brand-primary hover:border-opacity-70 dark:border-brand-primary dark:text-neutral-white",
      },
      {
        variant: "outlined",
        themeColor: "tietary",
        class:
          "hover:bg-opacity-50 bg-transparent text-brand-tietary hover:text-neutral-white dark:hover:bg-opacity-50 border border-brand-tietary hover:bg-brand-tietary hover:border-opacity-70 dark:border-brand-tietary dark:text-neutral-white",
      },
    ],
  }
);

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      type,
      themeColor,
      children,
      startArdornment,
      endArdornment,
      fullWidth,
      ...prop
    },
    ref
  ) => {
    return (
      <button
        type={type || "button"}
        data-te-ripple-init
        data-te-ripple-color="light"
        style={{}}
        className={classVariable(
          buttonVariants({ variant, size, themeColor, fullWidth }),
          className,
          ` ::before:content-[${startArdornment}] ::before:absolute ::before:left-3 ::before:top-1/2 ::before:-translate-y-1/2 
           ::before:opacity-0 ::before:transition ::before:duration-300 ::before:ease-in-out ::hover:before:opacity-10
            relative overflow-hidden ::after:content-[${endArdornment}] ::after:absolute  ::after:right-3 ::after:top-1/2 ::after:-translate-y-1/2
             `, " hover:opacity-70 duration200"
        )}
        ref={ref}
        {...prop}
      >
        {startArdornment && <span className="mr-2">{startArdornment}</span>}
        {children}
        {endArdornment && <span className="ml-2">{endArdornment}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
