import * as s from './thanks.css';
import { colorVars } from '@/styles/theme/colors.css';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import PieceOfCakeLabel from '@/assets/icons/piece-of-cake-label.svg?react';
import { HStack, VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';
import { useInViewHysteresis } from '@/pages/Home/sections/shared/useInViewHysteresis';
import Logo from './assets/logo.svg?react';

type ThanksEntry = {
  part: string;
  rows: string[][];
};

const thanksEntries: ThanksEntry[] = [
  {
    part: '졸업전시회 지도 선생님',
    rows: [['김호담 선생님']],
  },
  {
    part: '함께해주신 선생님',
    rows: [
      ['김호담 선생님'],
      ['이윤형 선생님'],
      ['최문선 선생님'],
    ],
  },
  {
    part: '졸업전시회 위원장',
    rows: [['김승호', '신우진']],
  },
  {
    part: '전시기획장',
    rows: [['박시현']],
  },
  {
    part: '메인 디자인',
    rows: [['강승연', '정시안']],
  },
  {
    part: '영상 디자인',
    rows: [['김래현', '김태양']],
  },
  {
    part: '웹 디자인',
    rows: [['김유담', '안하빈']],
  },
  {
    part: '도록',
    rows: [['김은진', '김태선']],
  },
  {
    part: '전시 기획',
    rows: [
      ['박시현', '유나빈'],
      ['장우빈', '김은진'],
      ['김태선', '김하람'],
      ['김한교', '정수인'],
    ],
  },
  {
    part: '도움 주신 분들',
    rows: [
      ['강건호', '권지원'],
      ['류세하', '박민석'],
      ['박시원', '박정우'],
      ['이경준', '주현명'],
      ['최인성'],
    ],
  },
];

const receiptVariants = {
  hidden: {
    opacity: 0,
    y: -120,
    rotate: -8,
    filter: 'blur(3px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    rotate: -2.5,
    filter: 'blur(0px)',
    transition: {
      opacity: {
        duration: 0.55,
        ease: 'easeOut',
      },
      filter: {
        duration: 0.65,
        ease: 'easeOut',
      },
      y: {
        type: 'spring',
        stiffness: 75,
        damping: 18,
        mass: 1.4,
      },
      rotate: {
        type: 'spring',
        stiffness: 90,
        damping: 18,
        mass: 1.2,
      },
    },
  },
} as const;

interface ThanksBlockProps extends ThanksEntry {
  className?: string;
}

function ThanksBlock(props: ThanksBlockProps) {
  const {
    part,
    rows,
    className,
  } = props;

  return (
    <HStack
      fullWidth
      spacing={4}
      align='start'
      className={className ?? s.thanksBlock}
    >
      <Typography
        nowrap
        variant='body.default'
        color={colorVars.grayscale[6]}
      >{part}
      </Typography>

      <HStack
        fullWidth
        height={24}
      >
        <div
          aria-hidden
          className={s.dashedStroke}
        />
      </HStack>

      <VStack
        className={s.namesColumn}
        align='end'
        spacing={0}
      >
        {rows.map((row, rowIndex) => (
          <HStack
            key={rowIndex}
            spacing={8}
            justify='end'
          >
            {row.map((name, nameIndex) => (
              <Typography
                key={`${rowIndex}-${nameIndex}`}
                variant='body.default'
                color={colorVars.grayscale[6]}
              >
                {name}
              </Typography>
            ))}
          </HStack>
        ))}
      </VStack>
    </HStack>
  );
}

export function HomeThanks() {
  const receiptRef = useRef<HTMLDivElement>(null);

  const receiptInView = useInViewHysteresis(receiptRef, {
    enterMargin: '0px 0px -280px 0px',
    exitMargin: '0px 0px -120px 0px',
  });

  return (
    <VStack
      fullWidth
      className={s.thanksSection}
      align='center'
      padding={{
        mobile: [48, 16],
        tablet: [48, 32],
        desktop: [48, 64],
      }}
    >
      <div className={s.receiptStage}>
        <motion.div
          ref={receiptRef}
          className={s.receiptMotion}
          variants={receiptVariants}
          initial='hidden'
          animate={receiptInView ? 'visible' : 'hidden'}
        >
          <section className={s.receipt}>
            <VStack
              fullWidth
              align='center'
            >
              <VStack
                fullWidth
                spacing={12}
              >
                <VStack
                  fullWidth
                  spacing={8}
                >
                  <Typography
                    nowrap
                    variant='body.default'
                    color='#2F1611'
                    textAlign='center'
                  >선린인터넷고등학교 콘텐츠디자인과 제14회 졸업전시회
                  </Typography>

                  <PieceOfCakeLabel
                    aria-label='Piece of Cake'
                    role='img'
                    className={s.titleLogo}
                  />
                </VStack>

                <VStack
                  fullWidth
                  spacing={4}
                >
                  <HStack
                    fullWidth
                    justify='between'
                    className={s.partNameHeader}
                  >
                    <Typography
                      variant='body.default'
                      color={colorVars.grayscale[6]}
                    >PART
                    </Typography>

                    <Typography
                      variant='body.default'
                      color={colorVars.grayscale[6]}
                    >NAME
                    </Typography>
                  </HStack>
                </VStack>

                {thanksEntries.map(entry => (
                  <ThanksBlock
                    key={entry.part}
                    {...entry}
                  />
                ))}
              </VStack>

              <Logo />
            </VStack>
          </section>
        </motion.div>
      </div>
    </VStack>
  );
}
