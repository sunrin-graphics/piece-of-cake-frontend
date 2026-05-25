import * as s from './link.css';
import { colorVars } from '@/styles/theme/colors.css';

import clsx from 'clsx';
import { NavLink } from 'react-router';
import { Typography } from '@/components/ui/Typography';

interface HeaderLinkProps {
  href: string;
  label: string;
  disabled?: boolean;
}

export function HeaderLink(props: HeaderLinkProps) {
  const {
    href,
    label,
    disabled,
  } = props;

  const content = (
    <Typography
      variant='body.default'
      color={disabled ? colorVars.grayscale[65] : colorVars.grayscale[100]}
    >{label}
    </Typography>
  );

  if (disabled) {
    return <span className={clsx(s.link, s.disabled)}>{content}</span>;
  }

  return (
    <NavLink
      to={href}
      className={({ isActive }) => clsx(s.link, !isActive && s.opacity)}
      aria-disabled={disabled}
    >
      {content}
    </NavLink>
  );
}
