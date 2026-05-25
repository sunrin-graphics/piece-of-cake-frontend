import * as s from './thanks.css';
import { colorVars } from '@/styles/theme/colors.css';

import CakeHeaderIcon from '@/assets/icons/cake-header.svg?react';
import PieceOfCakeTextLogo from '@/assets/icons/piece-of-cake-text-logo.svg?react';
import { InviteFrame, inviteStyles } from '@/components/Invite';
import { HStack, VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

type ThanksEntry = {
  title: string;
  names: string;
};

const supervisingTeacher: ThanksEntry = {
  title: '졸업전시회 지도 선생님',
  names: '김호담 선생님',
};

const collaboratingTeachers: ThanksEntry = {
  title: '함께해주신 선생님',
  names: '김호담 선생님, 이윤형 선생님, 최문선 선생님',
};

const designRoles: [ThanksEntry, ThanksEntry][] = [
  [
    {
      title: '메인 디자인', names: '강승연, 정시안',
    },
    {
      title: '영상 디자인', names: '김래현, 김태양',
    },
  ],
  [
    {
      title: '웹 디자인', names: '김유담, 안하빈',
    },
    {
      title: '도록', names: '김은진, 김태선',
    },
  ],
];

const exhibitionPlanning: ThanksEntry = {
  title: '전시 기획',
  names: '박시현, 유나빈, 장우빈, 김은진, 김태선, 김하람, 김한교',
};

const contributors: ThanksEntry = {
  title: '도와주신 분들',
  names: '류세하, 박민석, 박시원, 박정우, 이경준, 주현명, 최인성',
};

function ThanksBlock({
  title,
  names,
  className,
}: ThanksEntry & {
  className?: string;
}) {
  return (
    <InviteFrame className={className}>
      <VStack spacing={4}>
        <Typography
          variant='body.default'
          color={colorVars.brand.brownie}
        >
          {title}
        </Typography>

        <Typography
          variant='body.accent'
          color={colorVars.brand.brownie}
        >
          {names}
        </Typography>
      </VStack>
    </InviteFrame>
  );
}

export function HomeThanks() {
  return (
    <VStack
      fullWidth
      padding={[64, 16]}
      align='center'
    >
      <VStack
        fullWidth
        spacing={0}
        style={{ maxWidth: 480 }}
      >
        <CakeHeaderIcon className={inviteStyles.cakeHeader} />

        <VStack
          fullWidth
          padding={4}
          spacing={4}
          background={colorVars.static.white}
        >
          <InviteFrame variant='logo'>
            <PieceOfCakeTextLogo />
          </InviteFrame>
        </VStack>

        <VStack
          fullWidth
          padding={4}
          spacing={4}
          background={colorVars.static.white}
          className={inviteStyles.letterFrameContainer}
        >
          <ThanksBlock {...supervisingTeacher} />
          <ThanksBlock {...collaboratingTeachers} />

          {designRoles.map(row => (
            <HStack
              key={row.map(({ title }) => title).join('-')}
              fullWidth
              spacing={4}
            >
              {row.map(entry => (
                <ThanksBlock
                  key={entry.title}
                  {...entry}
                  className={s.halfFrame}
                />
              ))}
            </HStack>
          ))}

          <ThanksBlock {...exhibitionPlanning} />
          <ThanksBlock {...contributors} />
        </VStack>
      </VStack>
    </VStack>
  );
}
