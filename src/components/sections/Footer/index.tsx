import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import PieceOfCakeLabel from '@/assets/icons/piece-of-cake-label.svg?react';
import { DStack, VStack } from '@/components/layout/Stack';
import { FooterCopyright, FooterMembers } from '@/components/sections/Footer/sections';
import { Separator } from '@/components/ui/Separator';

export function Footer() {
  return (
    <VStack
      fullWidth
      as='footer'
      background={colorVars.static.white}
      className={s.base}
    >
      <DStack
        fullWidth
        direction={{
          desktop: 'horizontal', mobile: 'vertical', tablet: 'vertical',
        }}
      >
        <FooterCopyright />

        <Separator
          color={colorVars.static.black}
          direction={{
            desktop: 'vertical',
            tablet: 'horizontal',
            mobile: 'horizontal',
          }}
        />

        <FooterMembers />
      </DStack>

      <Separator
        color={colorVars.static.black}
        direction='horizontal'
      />

      <VStack
        fullWidth
        padding={16}
      >
        <PieceOfCakeLabel
          aria-label='Piece of Cake'
          className={s.label}
          role='img'
        />
      </VStack>
    </VStack>
  );
}
