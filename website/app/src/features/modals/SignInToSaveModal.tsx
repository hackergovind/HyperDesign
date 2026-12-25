import { LogIn, MessageCircle, Save, Sparkles, UserPlus } from 'lucide-react';
import type { SignInReason } from '../../lib/account';
import { Modal } from '../../sushi/atoms/Modal';
import { ModalHeader } from '../../sushi/molecules/ModalHeader';

interface SignInToSaveModalProps {
  open: boolean;
  reason?: SignInReason;
  diagramName: string;
  onClose: () => void;
  onLogin: () => void;
  onSignup: () => void;
}

export function SignInToSaveModal({
  open,
  reason = 'save',
  diagramName,
  onClose,
  onLogin,
  onSignup,
}: SignInToSaveModalProps) {
  if (!open) return null;

  const isAiChat = reason === 'ai-chat';
  const isAiHead = reason === 'ai-head';

  const icon = isAiChat ? (
    <MessageCircle className="w-4 h-4 text-n8n-300" />
  ) : isAiHead ? (
    <Sparkles className="w-4 h-4 text-n8n-300" />
  ) : (
    <Save className="w-4 h-4 text-n8n-300" />
  );

  const title = isAiChat
    ? 'Sign in to use AI Chat'
    : isAiHead
      ? 'Sign in to use AI Head'
      : 'Sign in to save';

  const dismissLabel = isAiChat || isAiHead ? 'Continue without AI' : 'Keep editing without saving';

  return (
    <Modal
      onClose={onClose}
      overlayTestId="signin-to-save-overlay"
      panelTestId="signin-to-save-modal"
      widthClass="w-full max-w-sm"
      panelClass="rounded-xl border border-rock-750 bg-rock-925 shadow-2xl p-5 space-y-4 text-xs"
    >
      <ModalHeader icon={icon} title={title} onClose={onClose} />

      <p className="text-[13px] leading-relaxed text-rock-300">
        {isAiChat ? (
          <>
            Sign in with Google or email to ask architecture questions and keep your chat history synced.
          </>
        ) : isAiHead ? (
          <>
            Sign in with Google or email to generate L1/L2/L3 system architectures and mini guides.
          </>
        ) : (
          <>
            Sign in with Google or email to save{' '}
            <span className="font-semibold text-rock-0">“{diagramName}”</span> and your drafts to your account. Your current canvas will be saved automatically after you sign in.
          </>
        )}
      </p>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          data-testid="signin-to-save-login"
          onClick={onLogin}
          className="w-full h-10 px-4 rounded-lg bg-n8n-400 hover:bg-n8n-500 text-neutral-900 font-semibold text-[13px] flex items-center justify-center gap-2 transition"
        >
          <LogIn className="w-4 h-4" />
          <span>Sign in with Google or email</span>
        </button>

        <button
          type="button"
          data-testid="signin-to-save-signup"
          onClick={onSignup}
          className="w-full h-10 px-4 rounded-lg border border-rock-600 bg-rock-800 hover:bg-rock-700 text-rock-100 font-semibold text-[13px] flex items-center justify-center gap-2 transition"
        >
          <UserPlus className="w-4 h-4" />
          <span>Create account</span>
        </button>
      </div>

      <div className="pt-1 text-center">
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-rock-400 hover:text-rock-100 underline underline-offset-2 transition"
        >
          {dismissLabel}
        </button>
      </div>
    </Modal>
  );
}
