import * as s from './link.css';
import { colorVars } from '@/styles/theme/colors.css';

import clsx from 'clsx';
import { NavLink } from 'react-router';
import { Typography } from '@/components/ui/Typography';

interface HeaderLinkProps {
  href: string;
  label: string;
}

export function HeaderLink(props: HeaderLinkProps) {
  const { href, label } = props;

  return (
    <NavLink
      to={href}
      className={({ isActive }) => clsx(s.link, !isActive && s.opacity)}
    >
      <Typography
        variant='body.default'
        color={colorVars.grayscale[100]}
      >{label}
      </Typography>
    </NavLink>
  );
}
