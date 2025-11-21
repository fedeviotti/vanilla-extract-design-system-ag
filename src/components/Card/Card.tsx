import React from 'react';
import { card, cardTitle, cardBody } from './Card.css';

interface CardProps {
  title?: string;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <div className={card}>
      {title && <h3 className={cardTitle}>{title}</h3>}
      <div className={cardBody}>{children}</div>
    </div>
  );
};
