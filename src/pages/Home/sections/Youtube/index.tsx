import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';

import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import { VStack } from '@/components/layout/Stack';

const TEASER_VIDEO_ID = 'JGwWNGJdvx8';

export function HomeYoutube() {
  return (
    <VStack
      fullWidth
      padding={[48, 64]}
    >
      <div
        style={{
          width: '100%', borderRadius: 16, overflow: 'hidden',
        }}
      >
        <LiteYouTubeEmbed
          id={TEASER_VIDEO_ID}
          title='PIECE OF CAKE! 공식 티저'
          wrapperClass='yt-lite'
          style={{
            width: '100%', display: 'block',
          }}
        />
      </div>
    </VStack>
  );
}
