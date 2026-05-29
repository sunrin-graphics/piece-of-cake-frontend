import * as s from './page.css';
import { colorVars } from '@/styles/theme/colors.css';

import { CircleAlert, Loader2, RefreshCw } from 'lucide-react';
import { type ReactNode, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGuestbookEntries } from '@/api/guestbook';
import PieceOfCakeLabel from '@/assets/icons/piece-of-cake-label.svg?react';
import Barcode from '@/assets/images/barcode.svg?react';
import { CakeBackground } from '@/components/CakeBackground';
import { VStack } from '@/components/layout/Stack';
import { Footer } from '@/components/sections/Footer';
import { HeaderSpacer } from '@/components/sections/Header';
import { Button } from '@/components/ui/Button';
import { Typography } from '@/components/ui/Typography';
import { GuestbookEntryList } from '@/pages/Guestbook/components/EntryList';
import { GuestbookToast } from '@/pages/Guestbook/components/Toast';
import { WriteGuestbookModal } from '@/pages/Guestbook/components/WriteModal';
import { countCharacters, countWords, formatSummaryCount } from '@/pages/Guestbook/data';

function ReceiptText({ children, className }: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Typography
      variant='body.default'
      color={colorVars.grayscale[6]}
      className={className}
    >
      {children}
    </Typography>
  );
}

function ReceiptDivider() {
  return (
    <div
      aria-hidden
      className={s.divider}
    />
  );
}

export function GuestbookPage() {
  const {
    data,
    isPending,
    isError,
    isFetching,
    refetch,
  } = useGuestbookEntries();

  const [modalOpen, setModalOpen] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [recentEntryId, setRecentEntryId] = useState<string | null>(null);
  const entries = data ?? [];
  const itemCount = entries.length;
  const wordCount = countWords(entries);
  const characterCount = countCharacters(entries);

  useEffect(() => {
    if (!toastVisible) {
      return;
    }

    const timer = window.setTimeout(() => {
      setToastVisible(false);
    }, 3000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [toastVisible]);

  useEffect(() => {
    if (recentEntryId == null) {
      return;
    }

    const timer = window.setTimeout(() => {
      setRecentEntryId(null);
    }, 900);

    return () => {
      window.clearTimeout(timer);
    };
  }, [recentEntryId]);

  function handleEntryCreated(entryId: string) {
    setRecentEntryId(entryId);

    setToastVisible(true);
  }

  return (
    <VStack
      fullWidth
      className={s.page}
    >
      <CakeBackground />
      <HeaderSpacer />

      <VStack
        fullWidth
        className={s.content}
        padding={{
          mobile: 8,
          tablet: 8,
          desktop: [16, 24],
        }}
        spacing={{
          mobile: 8,
          tablet: 12,
          desktop: 16,
        }}
      >
        <section className={s.receipt}>
          <div className={s.titleBlock}>
            <PieceOfCakeLabel
              aria-label='PIECE OF CAKE!'
              className={s.titleLogo}
              role='img'
            />
          </div>

          <ReceiptDivider />

          <div className={s.tableHeader}>
            <ReceiptText>순번</ReceiptText>
            <ReceiptText className={s.contentCell}>내용</ReceiptText>
            <ReceiptText className={s.authorCell}>작성자</ReceiptText>
          </div>

          <ReceiptDivider />

          {isPending && (
            <div className={s.receiptBlock}>
              <VStack
                fullWidth
                align='center'
                justify='center'
                spacing={8}
                className={s.statusState}
              >
                <Loader2
                  aria-hidden
                  className={s.spinner}
                  color={colorVars.grayscale[6]}
                  size={24}
                />

                <ReceiptText>불러오는 중...</ReceiptText>
              </VStack>
            </div>
          )}

          {isError && (
            <div className={s.receiptBlock}>
              <VStack
                fullWidth
                align='center'
                justify='center'
                spacing={8}
                className={s.statusState}
              >
                <CircleAlert
                  aria-hidden
                  color={colorVars.brand.cherishCherry}
                  size={24}
                />

                <ReceiptText>방명록을 불러오지 못했습니다.</ReceiptText>

                <Button
                  type='button'
                  disabled={isFetching}
                  leading={(
                    <RefreshCw
                      aria-hidden
                      className={isFetching ? s.spinner : undefined}
                      color={colorVars.brand.chocolate}
                      size={16}
                    />
                  )}
                  onClick={() => {
                    void refetch();
                  }}
                >
                  다시 불러오기
                </Button>
              </VStack>
            </div>
          )}

          {data != null && (
            <GuestbookEntryList
              entries={entries}
              recentEntryId={recentEntryId}
              onAddClick={() => setModalOpen(true)}
            />
          )}

          {data != null && (
            <>
              <ReceiptDivider />

              <div className={s.summaryBlock}>
                <div className={s.summaryRow}>
                  <ReceiptText>ITEM COUNT :</ReceiptText>
                  <ReceiptText>{formatSummaryCount(itemCount)}</ReceiptText>
                </div>

                <div className={s.summaryRow}>
                  <ReceiptText>NUMBER OF WORDS :</ReceiptText>
                  <ReceiptText>{formatSummaryCount(wordCount)}</ReceiptText>
                </div>

                <div className={s.summaryRow}>
                  <ReceiptText>NUMBER OF CHARACTERS :</ReceiptText>
                  <ReceiptText>{formatSummaryCount(characterCount)}</ReceiptText>
                </div>
              </div>

              <ReceiptDivider />

              <div className={s.closingReceiptBlock}>
                <div className={s.closingBlock}>
                  <Typography
                    variant='title.primary'
                    color={colorVars.grayscale[6]}
                    className={s.closingText}
                  >
                    ENJOY YOUR PIECE!
                  </Typography>

                  <Barcode
                    aria-hidden
                    className={s.barcode}
                  />
                </div>
              </div>
            </>
          )}
        </section>

        <Footer />
      </VStack>

      {createPortal(
        <>
          <button
            aria-label='방명록 작성하기'
            className={s.floatingButton}
            type='button'
            onClick={() => setModalOpen(true)}
          >
            <Typography
              variant='body.default'
              color={colorVars.static.white}
            >
              방명록 작성하기
            </Typography>
          </button>

          {modalOpen && (
            <WriteGuestbookModal
              onClose={() => setModalOpen(false)}
              onSuccess={entry => handleEntryCreated(entry.id)}
            />
          )}

          <GuestbookToast visible={toastVisible} />
        </>,
        document.body,
      )}
    </VStack>
  );
}
