import * as s from './styles.css';

import { Link } from 'react-router';
import Logo from '@/assets/icons/piece-of-cake.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { HeaderLink } from '@/components/sections/Header/link';
import { useExhibition } from '@/contexts/ExhibitionContext';

export function Header() {
  const { isOpen } = useExhibition();

  return (
    <VStack>
      <HStack
        fullWidth
        height={60}
      />

      <HStack
        fullWidth
        height={60}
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

        {isOpen && (
          <HStack
            spacing={24}
            className={s.nav}
          >

            <HeaderLink
              disabled
              href='/artworks'
              label='작품 목록'
            />

            <HeaderLink
              href='/members'
              label='참여 인원'
            />

            <HeaderLink
              disabled
              href='/guestbook'
              label='방명록'
            />
          </HStack>
        )}
      </HStack>
    </VStack>
  );
}
