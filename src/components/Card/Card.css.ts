import { style } from '@vanilla-extract/css';
import { sprinkles } from '../../styles/sprinkles.css';

export const card = style([
  sprinkles({
    background: 'white',
    borderRadius: 'large',
    padding: 'large',
    borderColor: 'border',
  }),
  {
    borderWidth: '1px',
    borderStyle: 'solid',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
  },
]);

export const cardTitle = style([
  sprinkles({
    fontSize: 'large',
    marginBottom: 'medium',
    color: 'text',
  }),
  {
    fontWeight: 'bold',
  },
]);

export const cardBody = sprinkles({
  color: 'textSecondary',
  fontSize: 'medium',
});
