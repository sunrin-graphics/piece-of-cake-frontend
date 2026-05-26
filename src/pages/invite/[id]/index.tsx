import * as styles from '../styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { Globe, MapPin } from 'lucide-react';
import { useParams } from 'react-router';
import { useInvitation } from '@/api/invitations';
import CakeHeaderIcon from '@/assets/icons/cake-header.svg?react';
import InstagramIcon from '@/assets/icons/instagram.svg?react';
import PieceOfCakeTextLogo from '@/assets/icons/piece-of-cake-text-logo.svg?react';
import { VStack } from '@/components/layout/Stack';
import { Typography } from '@/components/ui/Typography';

const EXHIBITION_MESSAGE = `완성된 결과물을 보며 사람들은 쉽게 말합니다.
시선을 사로잡는 화려한 색감, 완벽한 레이아웃.
사람들의 눈에 닿는 결과물은 너무나 당연하게도 아름답습니다.
하지만, 그 완벽한 한 조각을 완성하기 위해 보이지 않는 곳에서 얼마나 많은 층을 쌓아 올려야 했는지 우리는 잘 알고 있습니다.
이제 여러분이 직접 포크를 들고, 겉모습 아래 숨겨진 노력의 층들을 떠먹어 볼 시간입니다.
이번 졸업전시회 PIECE OF CAKE!는 누군가에겐 쉬운 한 조각처럼 보일지라도, 그 속은 우리의 진심 어린 노력으로만 단면을 완성했습니다.
우리의 노력이 여러분에게 가장 달콤한 케이크가 되기를 바라며, 맛있는 시간 보내시기 바랍니다.
Enjoy your piece!`;

const EXHIBITION_LOCATION = '선린인터넷고등학교 2호관 2층 상설전시실';
const EXHIBITION_DATE = '2026.05.27(수) - 2026.06.12(금)';
const ICON_SIZE = 20;
const ICON_STROKE_WIDTH = 1.25;

interface InviteViewPageProps {
  inviteId?: string;
}

export function InviteViewPage({ inviteId }: InviteViewPageProps = {}) {
  const { id: paramId } = useParams<{
    id: string;
  }>();

  const id = inviteId ?? paramId;

  const {
    data: invitation,
    isLoading,
    isError,
  } = useInvitation(id);

  if (isLoading) {
    return (
      <VStack
        fullWidth
        align='center'
        className={styles.pageContainer}
      >
        <Typography
          variant='body.default'
          color={colorVars.brand.brownie}
        >
          초대장을 불러오는 중...
        </Typography>
      </VStack>
    );
  }

  if (isError || !invitation) {
    return (
      <VStack
        fullWidth
        align='center'
        className={styles.pageContainer}
      >
        <Typography
          variant='body.default'
          color={colorVars.brand.brownie}
        >
          초대장을 찾을 수 없습니다.
        </Typography>
      </VStack>
    );
  }

  return (
    <VStack
      fullWidth
      align='center'
      className={styles.IdpageContainer}
    >
      <VStack
        fullWidth
        spacing={0}
        style={{ maxWidth: '480px' }}
        padding={[
          0, 0, 32, 0,
        ]}
      >
        <CakeHeaderIcon className={styles.cakeHeader} />

        <VStack
          fullWidth
          padding={4}
          spacing={4}
          background='#ffffff'
        >
          <div className={styles.logoFrame}>
            <div className={styles.logoInner}>
              <PieceOfCakeTextLogo />
            </div>
          </div>
        </VStack>

        <VStack
          fullWidth
          padding={4}
          spacing={4}
          background='#ffffff'
          className={styles.letterFrameContainer}
        >
          <div className={styles.letterFrame}>
            <div className={styles.letterInner}>
              <VStack spacing={12}>
                <Typography
                  variant='title.display'
                  color={colorVars.brand.brownie}
                >
                  To. {invitation.toName}
                </Typography>

                <Typography
                  variant='body.paragraph'
                  color={colorVars.brand.brownie}
                  whiteSpace='pre-line'
                >
                  {EXHIBITION_MESSAGE}
                </Typography>

                <Typography
                  variant='title.display'
                  color={colorVars.brand.brownie}
                  style={{
                    textAlign: 'right', width: '100%',
                  }}
                >
                  From. {invitation.fromName}
                </Typography>
              </VStack>
            </div>
          </div>

          <div className={styles.infoFrame}>
            <div className={styles.infoInner}>
              <VStack spacing={8}>
                <Typography
                  variant='title.primary'
                  color={colorVars.brand.brownie}
                >
                  전시 정보
                </Typography>

                <Typography
                  variant='body.default'
                  color={colorVars.brand.brownie}
                >
                  {EXHIBITION_LOCATION}
                </Typography>

                <Typography
                  variant='body.default'
                  color={colorVars.brand.brownie}
                >
                  {EXHIBITION_DATE}
                </Typography>
              </VStack>
            </div>
          </div>

          <div className={styles.infoFrame}>
            <div className={styles.actionBar}>
              <a
                href='https://sunrin.graphics/2026'
                target='_blank'
                rel='noopener noreferrer'
                className={styles.actionButton}
              >
                <Globe
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  strokeWidth={ICON_STROKE_WIDTH}
                />

                <Typography
                  variant='body.default'
                  color={colorVars.brand.brownie}
                >
                  웹사이트
                </Typography>
              </a>

              <a
                href='https://www.instagram.com/sunrin.design_exhibit/'
                target='_blank'
                rel='noopener noreferrer'
                className={styles.actionButton}
              >
                <InstagramIcon
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                />

                <Typography
                  variant='body.default'
                  color={colorVars.brand.brownie}
                >
                  인스타그램
                </Typography>
              </a>

              <a
                href='https://map.naver.com/p/entry/place/37406251?c=17.50,0,0,0,dh&placePath=/home?from=map&fromPanelNum=1&additionalHeight=76&timestamp=202605261510&locale=ko&svcName=map_pcv5'
                target='_blank'
                rel='noopener noreferrer'
                className={styles.actionButton}
              >
                <MapPin
                  width={ICON_SIZE}
                  height={ICON_SIZE}
                  strokeWidth={ICON_STROKE_WIDTH}
                />

                <Typography
                  variant='body.default'
                  color={colorVars.brand.brownie}
                >
                  지도 보기
                </Typography>
              </a>
            </div>
          </div>
        </VStack>
      </VStack>
    </VStack>
  );
}
