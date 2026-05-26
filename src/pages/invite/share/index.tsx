import * as styles from '../styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { useState } from 'react';
import previewImage from '@/assets/icons/piece-of-cake-graphic.svg';
import PieceOfCakeTextLogo from '@/assets/icons/piece-of-cake-text-logo.svg?react';
import { VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

interface InviteShareProps {
  id: string;
  to: string;
  from: string;
  onReset: () => void;
}

const EXHIBITION_MESSAGE = (from: string, to: string, inviteUrl: string) => `
안녕하세요!

선린인터넷고등학교 콘텐츠디자인과 제14회 졸업전시회,
〈PIECE OF CAKE!〉의 온라인 초대장을 보내드립니다. 🍰

한 조각의 케이크처럼 쉽게 완성된 것처럼 보이지만,
그 속에는 우리의 노력과 이야기가 겹겹이 쌓여 있습니다.
함께 즐겨주세요.

Enjoy your piece!

${from}님이 ${to}님께 드립니다.

초대장 링크: ${inviteUrl}
`.trim();

export function InviteShare({
  id,
  to,
  from,
  onReset,
}: InviteShareProps) {
  const [copyMessage, setCopyMessage] = useState<string | null>(null);
  const inviteUrl = `https://sunrin.graphics/2026/invite/${id}`;

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: 'PIECE OF CAKE! 온라인 초대장',
        text: EXHIBITION_MESSAGE(from, to, inviteUrl),
      });
    } else {
      await navigator.clipboard.writeText(inviteUrl);

      setCopyMessage('링크가 복사되었습니다!');

      window.setTimeout(() => {
        setCopyMessage(null);
      }, 3000);
    }
  };

  const handlePreview = () => {
    window.open(inviteUrl, '_blank');
  };

  return (
    <VStack
      fullWidth
      spacing={0}
      style={{ maxWidth: '480px' }}
    >
      <VStack
        fullWidth
        padding={16}
        spacing={16}
        align='center'
      >
        <VStack
          align='center'
          spacing={8}
        >
          <PieceOfCakeTextLogo />

          <Typography
            variant='title.display'
            color={colorVars.brand.cherishCherry}
          >
            초대장 생성기!
          </Typography>
        </VStack>

        <Typography
          variant='title.primary'
          color={colorVars.brand.brownie}
        >
          초대장이 생성됐으니 공유해보세요!
        </Typography>
      </VStack>

      <VStack
        fullWidth
        padding={[8, 16]}
        align='center'
      >
        <div className={styles.previewImage}>
          <img
            src={previewImage}
            alt='초대장 미리 보기'
          />
        </div>
      </VStack>

      <VStack
        fullWidth
        padding={[16, 8]}
        spacing={8}
      >
        <button
          type='button'
          className={styles.primaryButton}
          onClick={handleShare}
        >
          <Typography
            variant='body.accent'
            color={colorVars.brand.milkWhite}
          >
            공유하기
          </Typography>
        </button>

        {copyMessage != null && (
          <Typography
            variant='body.default'
            textAlign='center'
            color={colorVars.brand.brownie}
            role='status'
          >
            {copyMessage}
          </Typography>
        )}

        <div className={styles.buttonRow}>
          <button
            type='button'
            className={styles.secondaryButton}
            onClick={handlePreview}
          >
            <Typography
              variant='body.accent'
              color={colorVars.brand.cherishCherry}
            >
              초대장 미리 보기
            </Typography>
          </button>

          <button
            type='button'
            className={styles.secondaryButton}
            onClick={onReset}
          >
            <Typography
              variant='body.accent'
              color={colorVars.brand.cherishCherry}
            >
              다시 만들기
            </Typography>
          </button>
        </div>
      </VStack>
    </VStack>
  );
}
