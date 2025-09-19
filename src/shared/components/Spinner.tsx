import React from "react";

interface SpinnerProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  variant?:
    | "default"
    | "primary"
    | "secondary"
    | "success"
    | "danger"
    | "warning"
    | "info"
    | "light"
    | "dark";
  color?: string;
  className?: string;
  stroke?: number;
}

const Spinner: React.FC<SpinnerProps> = ({
  className = "",
  size = "sm",
  variant = "default",
}) => {
  const sizeConfig = {
    xs: "size-4 border-2",
    sm: "size-6 border-2",
    md: "size-8 border-2",
    lg: "size-10 border-4",
    xl: "size-12 border-4",
  };
  const colorConfig: { [key: string]: string } = {
    default: "border-white/20 border-l-white",
  };
  return (
    <div
      className={`border ${sizeConfig[size]} ${colorConfig[variant]} rounded-full animate-spin ${className}`}
      data-testid="spinner"
    ></div>
  );
};

export default Spinner;
