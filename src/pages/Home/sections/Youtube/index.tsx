import { VStack } from '@/components/layout/Stack';

const TEASER_VIDEO_URL = 'https://www.youtube.com/embed/FDYafDxJTjQ?si=Jgd6t-2JK9gO_aov';

export function HomeYoutube() {
  return (
    <VStack
      fullWidth
      padding={{
        mobile: [48, 16],
        tablet: 48,
        desktop: 64,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          paddingBottom: '56.25%',
          borderRadius: 16,
          overflow: 'hidden',
        }}
      >
        <iframe
          src={TEASER_VIDEO_URL}
          title='PIECE OF CAKE! 공식 티저'
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none',
          }}
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
          referrerPolicy='strict-origin-when-cross-origin'
          allowFullScreen
        />
      </div>
    </VStack>
  );
}
