import { Share2 } from 'lucide-react';

interface ShareButtonProps {
  amountLabel: string;
  greetingText: string;
  onFeedback: (message: string) => void;
}

function fallbackCopyText(text: string): boolean {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return copied;
}

export function ShareButton({ amountLabel, greetingText, onFeedback }: ShareButtonProps) {
  const handleShare = async () => {
    const shareText = `Tôi vừa nhận được ${amountLabel} lì xì đầu năm! 🧧 ${greetingText}`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'LÌ XÌ ĐẦU NĂM 🧧',
          text: shareText,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
        onFeedback('Đã sao chép lộc & lời chúc để chia sẻ!');
        return;
      }
    } catch {
      // Fall through to execCommand fallback
    }

    if (fallbackCopyText(shareText)) {
      onFeedback('Đã sao chép lộc & lời chúc để chia sẻ!');
    } else {
      onFeedback(shareText);
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-secondary-container text-light-on-secondary-container border border-light-secondary/40 shadow-sm transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary cursor-pointer whitespace-nowrap shrink-0"
    >
      <Share2 className="w-[18px] h-[18px] stroke-[2]" aria-hidden="true" />
      <span className="font-label text-label-lg uppercase tracking-wider">
        CHIA SẺ MAY MẮN
      </span>
    </button>
  );
}
