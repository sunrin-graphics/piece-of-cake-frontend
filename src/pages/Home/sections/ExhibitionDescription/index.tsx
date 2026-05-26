import { colorVars } from '@/styles/theme/colors.css';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

const descriptions = [
  `완성된 결과물을 보며 사람들은 쉽게 말합니다.
  시선을 사로잡는 화려한 색감, 완벽한 레이아웃
  사람들의 눈에 닿는 결과물은 너무나 당연하게도 아름답습니다.`,
  `하지만, 그 완벽한 한 조각을 완성하기 위해 보이지 않는 곳에서
  얼마나 많은 층을 쌓아 올려야 했는지 우리는 잘 알고 있습니다.
  이제 여러분이 직접 포크를 들고, 겉모습 아래 숨겨진 노력의 층들을 떠먹어 볼 시간입니다`,
  `이번 졸업전시회 PIECE OF CAKE!는 누군가에겐 쉬운 한 조각처럼 보일지라도,
  그 속은 우리의 진심 어린 노력으로만 단면을 완성했습니다.`,
  `우리의 노력이 여러분에게 가장 달콤한 케이크가 되기를 바라며,
  맛있는 시간 보내시기 바랍니다.`,
  'Enjoy your piece!',
];

const EASE: [number, number, number, number] = [
  0.25, 0.46, 0.45, 0.94,
];

function makeVariants(i: number) {
  return {
    hidden: {
      opacity: 0,
      y: -10,
      filter: 'blur(3px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.7,
        ease: EASE,
        delay: i * 0.2,
      },
    },
  };
}

function AnimatedDescription({ text, index }: {
  text: string; index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const inView = useInView(ref, {
    once: false,
    margin: '0px 0px -200px 0px',
  });

  return (
    <motion.div
      ref={ref}
      variants={makeVariants(index)}
      initial='hidden'
      animate={inView ? 'visible' : 'hidden'}
      style={{ textAlign: 'center' }}
    >
      <Typography
        textAlign='center'
        color={colorVars.grayscale[100]}
        whiteSpace='pre-wrap'
        variant={{
          mobile: 'body.paragraph',
          tablet: 'body.bigger2',
          desktop: 'body.bigger2',
        }}
      >
        {text}
      </Typography>
    </motion.div>
  );
}

export function HomeExhibitionDescription() {
  const titleRef = useRef<HTMLDivElement>(null);

  const titleInView = useInView(titleRef, {
    once: false,
    margin: '0px 0px -160px 0px',
  });

  return (
    <VStack
      fullWidth
      spacing={16}
      justify='center'
      align='center'
      padding={[48, 0]}
    >
      <motion.div
        ref={titleRef}
        variants={makeVariants(0)}
        initial='hidden'
        animate={titleInView ? 'visible' : 'hidden'}
      >
        <Typography
          variant='body.accent'
          color={colorVars.brand.cherishCherry}
        >
          전시 설명
        </Typography>
      </motion.div>

      <VStack
        fullWidth
        align='center'
        spacing={16}
      >
        {descriptions.map((description, index) => (
          <AnimatedDescription
            key={index}
            text={description}
            index={index}
          />
        ))}
      </VStack>
    </VStack>
  );
}
