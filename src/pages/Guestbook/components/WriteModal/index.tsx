import * as s from './styles.css';
import { colorVars } from '@/styles/theme/colors.css';

import { useQueryClient } from '@tanstack/react-query';
import clsx from 'clsx';
import { Loader2, X } from 'lucide-react';
import { useCallback, useState } from 'react';
import { guestbookQueryKey, useCreateGuestbookEntry } from '@/api/guestbook';
import type { GuestbookEntry } from '@/api/guestbook/schema';
import { Typography } from '@/components/ui/Typography';
import { CustomTypo } from '@/components/ui/Typography/CustomTypo';

const MAX_CONTENT_LENGTH = 300;
const MAX_NAME_LENGTH = 49;
const CLOSE_DELAY_MS = 220;

interface WriteGuestbookModalProps {
  onClose: () => void;
  onSuccess?: (entry: GuestbookEntry) => void;
}

export function WriteGuestbookModal({ onClose, onSuccess }: WriteGuestbookModalProps) {
  const [content, setContent] = useState('');
  const [name, setName] = useState('');
  const [isClosing, setIsClosing] = useState(false);
  const queryClient = useQueryClient();
  const { mutate, isPending } = useCreateGuestbookEntry();

  const handleClose = useCallback(() => {
    setIsClosing(true);

    setTimeout(onClose, CLOSE_DELAY_MS);
  }, [onClose]);

  function handleOverlayClick(e: React.MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) handleClose();
  }

  function handleSubmit() {
    const trimmedName = name.trim();
    const trimmedContent = content.trim();

    if (!trimmedName || !trimmedContent || trimmedName.length >= 50) return;

    mutate({
      nickname: trimmedName,
      content: trimmedContent,
    }, {
      onSuccess: (newEntry) => {
        queryClient.setQueryData<GuestbookEntry[]>(guestbookQueryKey, (current) => {
          if (current == null) {
            return [newEntry];
          }

          if (current.some(entry => entry.id === newEntry.id)) {
            return current;
          }

          return [newEntry, ...current];
        });

        handleClose();
        onSuccess?.(newEntry);
      },
    });
  }

  return (
    <div
      className={clsx(s.overlay, isClosing && s.overlayClosing)}
      onClick={handleOverlayClick}
    >
      <div className={clsx(s.modal, isClosing && s.modalClosing)}>
        <div className={s.titleRow}>
          <Typography
            variant='title.primary'
            color={colorVars.grayscale[100]}
          >
            방명록 작성하기
          </Typography>

          <button
            aria-label='닫기'
            className={s.closeButton}
            type='button'
            onClick={handleClose}
          >
            <X
              size={24}
              color={colorVars.static.white}
            />
          </button>
        </div>

        <div className={s.textareaBox}>
          <textarea
            className={s.textarea}
            maxLength={MAX_CONTENT_LENGTH}
            placeholder='전시회에 대한 감상이나 응원의 말을 남겨주세요'
            value={content}
            onChange={e => setContent(e.target.value)}
          />

          <div className={s.letterCount}>
            <CustomTypo
              font='sans'
              weight={500}
              size={14}
              lineHeight='150%'
              letterSpacing='-0.05em'
              color={colorVars.grayscale[65]}
            >
              {content.length}/{MAX_CONTENT_LENGTH} 자
            </CustomTypo>
          </div>
        </div>

        <div className={s.bottomRow}>
          <div className={s.nameInputBox}>
            <input
              className={s.nameInput}
              maxLength={MAX_NAME_LENGTH}
              placeholder='이름을 입력해주세요'
              type='text'
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <button
            className={clsx(s.submitButton, isPending && s.submitButtonPending)}
            disabled={isPending}
            type='button'
            onClick={handleSubmit}
          >
            {isPending
              ? (
                <Loader2
                  aria-hidden
                  className={s.spinner}
                  color={colorVars.grayscale[100]}
                  size={18}
                />
              )
              : (
                <Typography
                  variant='body.default'
                  color={colorVars.grayscale[100]}
                >
                  등록하기
                </Typography>
              )}
          </button>
        </div>

        <Typography
          variant='body.default'
          color={colorVars.brand.cherishCherry}
        >
          ※ 비속어를 사용하지 말아주세요
        </Typography>
      </div>
    </div>
  );
}
