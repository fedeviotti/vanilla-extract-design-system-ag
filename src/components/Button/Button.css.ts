import { recipe } from '@vanilla-extract/recipes';
import { sprinkles } from '../../styles/sprinkles.css';
import { vars } from '../../styles/vars.css';

export const button = recipe({
  base: sprinkles({
    display: 'inline',
    paddingY: 'medium',
    paddingX: 'large',
    borderRadius: 'medium',
    color: 'white',
    placeItems: 'center',
  }),
  variants: {
    variant: {
      primary: {
        backgroundColor: vars.color.brand,
        ':hover': {
          backgroundColor: vars.color.brandHover,
        },
      },
      secondary: {
        backgroundColor: vars.color.textSecondary,
        ':hover': {
          backgroundColor: vars.color.text,
        },
      },
      danger: {
        backgroundColor: vars.color.error,
      },
    },
    size: {
      small: sprinkles({
        fontSize: 'small',
        paddingY: 'small',
        paddingX: 'medium',
      }),
      medium: sprinkles({
        fontSize: 'medium',
      }),
      large: sprinkles({
        fontSize: 'large',
        paddingY: 'large',
        paddingX: 'xlarge',
      }),
    },
  },
  defaultVariants: {
    variant: 'primary',
    size: 'medium',
  },
});
