import React from "react";
import { type VariantProps } from "class-variance-authority";
import { buttonVariants } from "./Button";

interface ButtonFormProps {
  startArdornment?: React.ReactNode;
  endArdornment?: React.ReactNode;
}
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants>,
    ButtonFormProps {}

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    ButtonFormProps {}