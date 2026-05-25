import * as styles from '../styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { useState } from 'react';
import PieceOfCakeTextLogo from '@/assets/icons/piece-of-cake-text-logo.svg?react';
import { VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';
import { InviteShare } from '../share';

interface CreatedInvite {
  to: string;
  from: string;
}

export function InviteCreatePage() {
  const [to, setTo] = useState('');
  const [from, setFrom] = useState('');
  const [code, setCode] = useState('');
  const [created, setCreated] = useState<CreatedInvite | null>(null);

  const handleSubmit = () => {
    if (!to.trim() || !from.trim() || !code.trim()) return;

    setCreated({
      to: to.trim(), from: from.trim(),
    });
  };

  const handleReset = () => {
    setCreated(null);

    setTo('');

    setFrom('');

    setCode('');
  };

  if (created) {
    return (
      <VStack
        fullWidth
        align='center'
        className={styles.pageContainer}
      >
        <InviteShare
          to={created.to}
          from={created.from}
          onReset={handleReset}
        />
      </VStack>
    );
  }

  return (
    <VStack
      fullWidth
      align='center'
      className={styles.pageContainer}
    >
      <VStack
        fullWidth
        spacing={0}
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
            온라인 초대장으로 졸업전시회에 초대해보세요!
          </Typography>
        </VStack>

        <VStack
          fullWidth
          padding={16}
          spacing={16}
        >
          <VStack
            fullWidth
            spacing={8}
          >
            <Typography
              variant='body.default'
              color={colorVars.brand.brownie}
            >
              To.
            </Typography>

            <input
              type='text'
              className={styles.inputField}
              placeholder='사랑하는 부모님'
              value={to}
              onChange={e => setTo(e.target.value)}
            />
          </VStack>

          <VStack
            fullWidth
            spacing={8}
          >
            <Typography
              variant='body.default'
              color={colorVars.brand.brownie}
            >
              From.
            </Typography>

            <input
              type='text'
              className={styles.inputField}
              placeholder='당신의 이름을 적어보세요'
              value={from}
              onChange={e => setFrom(e.target.value)}
            />
          </VStack>

          <VStack
            fullWidth
            spacing={8}
          >
            <Typography
              variant='body.default'
              color={colorVars.brand.brownie}
            >
              Code
            </Typography>

            <input
              type='password'
              className={styles.inputField}
              placeholder='졸업생분들의 비밀 코드를 입력해주세요'
              value={code}
              onChange={e => setCode(e.target.value)}
            />
          </VStack>

          <button
            type='button'
            className={styles.primaryButton}
            onClick={handleSubmit}
          >
            <Typography
              variant='body.accent'
              color={colorVars.brand.milkWhite}
            >
              초대장 생성하기
            </Typography>
          </button>
        </VStack>
      </VStack>
    </VStack>
  );
}
