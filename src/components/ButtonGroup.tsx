import React from 'react';
import { classNames } from '../utils/helpers';

interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

const ButtonGroup: React.FC<ButtonGroupProps> = ({ 
  children, 
  className,
  title 
}) => {
  return (
    <div 
      className={classNames('button-group', className)}
      title={title}
      role="group"
      aria-label={title}
    >
      {children}
    </div>
  );
};

export default ButtonGroup;