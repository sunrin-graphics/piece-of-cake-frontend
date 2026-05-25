import * as s from './styles.css';

import { useLenis } from 'lenis/react';
import { useState } from 'react';
import { Link } from 'react-router';
import Logo from '@/assets/icons/piece-of-cake.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { joinClassNames } from '@/components/layout/Stack/utils/joinClassNames';
import { HeaderLink } from '@/components/sections/Header/link';

const SCROLL_THRESHOLD = 100;

export function Header() {
  const [scrollY, setScrollY] = useState(0);

  useLenis(lenis => {
    setScrollY(lenis.scroll);
  });

  const isScrolled = scrollY >= SCROLL_THRESHOLD;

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
        className={joinClassNames(s.base, isScrolled ? s.scrolled : undefined)}
        padding={{
          mobile: [0, 16], desktop: [0, 24], tablet: [0, 20],
        }}
      >
        <Link to='/'>
          <Logo />
        </Link>

        <HStack spacing={24}>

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
    </VStack>
  );
}
