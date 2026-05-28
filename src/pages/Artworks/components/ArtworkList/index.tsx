import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { AnimatePresence, motion } from 'framer-motion';
import { FileText, ImageOff, MonitorPlay } from 'lucide-react';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { PdfThumbnail } from '@/components/ui/PdfThumbnail';
import { Skeleton } from '@/components/ui/Skeleton';
import { Typography } from '@/components/ui/Typography';
import type { ArtworkListItem } from '@/pages/Artworks/data';

type ArtworkListProps = {
  items: ArtworkListItem[];
};

function resolveYouTubeThumbnail(url: string) {
  try {
    const u = new URL(url);

    let videoId: string | null = null;

    if (u.hostname === 'youtu.be') {
      videoId = u.pathname.slice(1);
    } else if (u.hostname.includes('youtube.com')) {
      videoId = u.searchParams.get('v') ?? u.pathname.replace('/embed/', '') ?? null;
    }

    return videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : null;
  } catch {
    return null;
  }
}

function ArtworkRow({ artwork }: {
  artwork: ArtworkListItem;
}) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);
  const [imageState, setImageState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div
      className={s.row}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => void navigate(`/works/${artwork.id}`)}
    >
      <div className={s.rowGrid}>
        <Typography
          truncate
          variant='body.default'
          color={isHovered ? colorVars.grayscale[100] : colorVars.grayscale[6]}
        >
          {artwork.name}
        </Typography>

        <Typography
          truncate
          variant='body.default'
          className={s.ingredientsCell}
          color={isHovered ? 'rgba(255, 255, 255, 0.8)' : colorVars.grayscale[50]}
        >
          {artwork.ingredients}
        </Typography>

        <Typography
          truncate
          variant='body.default'
          className={s.designersCell}
          color={isHovered ? 'rgba(255, 255, 255, 0.8)' : colorVars.grayscale[50]}
        >
          {artwork.designers}
        </Typography>
      </div>

      <AnimatePresence initial={false}>
        {isHovered && (
          <motion.div
            key='preview'
            style={{ overflow: 'hidden' }}
            initial={{
              height: 0, opacity: 0,
            }}
            animate={{
              height: 'auto', opacity: 1,
            }}
            exit={{
              height: 0, opacity: 0,
            }}
            transition={{
              height: {
                duration: 0.4,
                ease: [
                  0.25, 0.46, 0.45, 0.94,
                ],
              },
              opacity: { duration: 0.2 },
            }}
          >
            <div className={s.previewWrap}>
              {artwork.previewType == null
                ? (
                  <div className={s.documentPreview}>
                    <ImageOff
                      aria-hidden
                      color={colorVars.grayscale[50]}
                      size={32}
                    />

                    <Typography
                      variant='body.default'
                      color={colorVars.grayscale[38]}
                    >
                      사진이 없습니다.
                    </Typography>
                  </div>
                )
                : artwork.previewType === 'document'
                  ? (
                    <div className={s.documentPreview}>
                      <FileText
                        aria-hidden
                        color={colorVars.grayscale[50]}
                        size={32}
                      />

                      <Typography
                        variant='body.default'
                        color={colorVars.grayscale[38]}
                      >
                        문서 파일입니다.
                      </Typography>
                    </div>
                  )
                  : artwork.previewType === 'pdf'
                    ? (
                      <PdfThumbnail
                        url={artwork.previewUrl}
                        width={320}
                        height={200}
                        label={artwork.name}
                      />
                    )
                    : artwork.previewType === 'video'
                      ? (
                        <div
                          style={{
                            position: 'relative', width: 320, height: 200,
                          }}
                        >
                          <video
                            ref={videoRef}
                            muted
                            playsInline
                            preload='metadata'
                            src={artwork.previewUrl}
                            style={{
                              display: 'block',
                              width: 320,
                              height: 200,
                              objectFit: 'cover',
                              outline: `1.5px solid ${colorVars.grayscale[6]}`,
                              outlineOffset: '-1.5px',
                            }}
                            onLoadedMetadata={e => {
                              (e.currentTarget as HTMLVideoElement).currentTime = 0;
                            }}
                          />
                        </div>
                      )
                      : artwork.previewType === 'youtube'
                        ? (() => {
                          const thumb = resolveYouTubeThumbnail(artwork.previewUrl);

                          return thumb
                            ? (
                              <div
                                style={{
                                  position: 'relative', width: 320, height: 200,
                                }}
                              >
                                <img
                                  alt={artwork.name}
                                  src={thumb}
                                  style={{
                                    display: 'block',
                                    width: 320,
                                    height: 200,
                                    objectFit: 'cover',
                                    outline: `1.5px solid ${colorVars.grayscale[6]}`,
                                    outlineOffset: '-1.5px',
                                  }}
                                />
                              </div>
                            )
                            : (
                              <div className={s.documentPreview}>
                                <MonitorPlay
                                  aria-hidden
                                  color={colorVars.grayscale[50]}
                                  size={32}
                                />

                                <Typography
                                  variant='body.default'
                                  color={colorVars.grayscale[38]}
                                >
                                  YouTube 영상입니다.
                                </Typography>
                              </div>
                            );
                        })()
                        : artwork.previewType === 'embed'
                          ? (
                            <div className={s.documentPreview}>
                              <MonitorPlay
                                aria-hidden
                                color={colorVars.grayscale[50]}
                                size={32}
                              />

                              <Typography
                                variant='body.default'
                                color={colorVars.grayscale[38]}
                              >
                                임베드 콘텐츠입니다.
                              </Typography>
                            </div>
                          )
                          : imageState !== 'error'
                            ? (
                              <div
                                style={{
                                  position: 'relative', width: 320, height: 200,
                                }}
                              >
                                {imageState === 'loading' && (
                                  <div
                                    style={{
                                      position: 'absolute', inset: 0,
                                    }}
                                  >
                                    <Skeleton
                                      width={320}
                                      height={200}
                                    />
                                  </div>
                                )}

                                <img
                                  alt={artwork.name}
                                  className={s.previewImage}
                                  src={artwork.previewUrl}
                                  style={{
                                    opacity: imageState === 'loaded' ? 1 : 0,
                                    transition: 'opacity 0.2s ease',
                                  }}
                                  onLoad={() => setImageState('loaded')}
                                  onError={() => setImageState('error')}
                                />
                              </div>
                            )
                            : (
                              <div className={s.documentPreview}>
                                <ImageOff
                                  aria-hidden
                                  color={colorVars.grayscale[50]}
                                  size={32}
                                />

                                <Typography
                                  variant='body.default'
                                  color={colorVars.grayscale[38]}
                                >
                                  사진이 없습니다.
                                </Typography>
                              </div>
                            )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ArtworkList({ items }: ArtworkListProps) {
  return (
    <div className={s.list}>
      <div className={s.header}>
        <div className={s.headerGrid}>
          <Typography
            variant='body.default'
            color={colorVars.static.white}
          >
            작품 이름
          </Typography>

          <Typography
            variant='body.default'
            color={colorVars.static.white}
            className={s.ingredientsCell}
          >
            첨가 성분
          </Typography>

          <Typography
            variant='body.default'
            color={colorVars.static.white}
            className={s.designersCell}
          >
            디자이너
          </Typography>
        </div>
      </div>

      {items.map((artwork, index) => (
        <motion.div
          key={artwork.id}
          initial={{
            opacity: 0, y: 12,
          }}
          animate={{
            opacity: 1, y: 0,
          }}
          transition={{
            duration: 0.5,
            ease: [
              0.16, 1, 0.3, 1,
            ],
            delay: index * 0.04,
          }}
        >
          <ArtworkRow artwork={artwork} />
        </motion.div>
      ))}
    </div>
  );
}
