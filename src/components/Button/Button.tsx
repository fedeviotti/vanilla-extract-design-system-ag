import React from 'react';
import { button } from './Button.css';
import { sprinkles, type Sprinkles } from '../../styles/sprinkles.css';

interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'>, Sprinkles {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
}

export const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  children,
  className,
  // Sprinkles props
  display,
  flexDirection,
  flexWrap,
  justifyContent,
  alignItems,
  padding,
  paddingX,
  paddingY,
  paddingTop,
  paddingBottom,
  paddingLeft,
  paddingRight,
  margin,
  marginX,
  marginY,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  gap,
  color,
  background,
  borderColor,
  fontSize,
  borderRadius,
  placeItems,
  ...props
}) => {
  const atomProps: Sprinkles = {
    display,
    flexDirection,
    flexWrap,
    justifyContent,
    alignItems,
    padding,
    paddingX,
    paddingY,
    paddingTop,
    paddingBottom,
    paddingLeft,
    paddingRight,
    margin,
    marginX,
    marginY,
    marginTop,
    marginBottom,
    marginLeft,
    marginRight,
    gap,
    color,
    background,
    borderColor,
    fontSize,
    borderRadius,
    placeItems,
  };

  return (
    <button
      className={`${button({ variant, size })} ${sprinkles(atomProps)} ${className || ''}`}
      {...props}
    >
      {children}
    </button>
  );
};
