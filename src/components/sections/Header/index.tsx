import * as s from './styles.css';

import { Link } from 'react-router';
import Logo from '@/assets/icons/piece-of-cake.svg?react';
import { HStack } from '@/components/layout/Stack';
import { HeaderLink } from '@/components/sections/Header/link';

export const HEADER_HEIGHT = 60;

export function HeaderSpacer() {
  return (
    <HStack
      fullWidth
      height={HEADER_HEIGHT}
    />
  );
}

export function Header() {
  return (
    <HStack
      fullWidth
      height={HEADER_HEIGHT}
      align='center'
      as='header'
      justify='between'
      className={s.base}
      padding={{
        mobile: [0, 16], desktop: [0, 24], tablet: [0, 20],
      }}
    >
      <Link
        to='/'
        className={s.logoLink}
      >
        <Logo />
      </Link>

      <HStack
        spacing={24}
        className={s.nav}
      >
        <HeaderLink
          href='/artworks'
          label='작품 목록'
        />

        <HeaderLink
          href='/members'
          label='참여 인원'
        />

        <HeaderLink
          href='/guestbook'
          label='방명록'
        />
      </HStack>
    </HStack>
  );
}
