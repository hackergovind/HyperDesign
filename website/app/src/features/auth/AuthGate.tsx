import type { ReactNode } from 'react';
import { Show, SignIn, SignUp } from '@clerk/react';
import { AuthBrand } from './AuthBrand';
import { useAuthMode, type AuthMode } from './useAuthMode';

interface AuthGateProps {
  children: ReactNode;
}

function AuthModeTab({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-1.5 rounded-md text-xs font-medium transition ${
        active ? 'bg-[#efefe4] text-[#0b0b0c]' : 'text-neutral-300 hover:text-white'
      }`}
    >
      {label}
    </button>
  );
}

function AuthModeToggle({
  mode,
  onSwitch,
}: {
  mode: AuthMode;
  onSwitch: (next: AuthMode) => void;
}) {
  return (
    <div className="flex items-center gap-2 mb-5 p-1 rounded-lg bg-white/5 border border-white/10">
      <AuthModeTab active={mode === 'signin'} label="Log in" onClick={() => onSwitch('signin')} />
      <AuthModeTab active={mode === 'signup'} label="Sign up" onClick={() => onSwitch('signup')} />
    </div>
  );
}

export function AuthGate({ children }: AuthGateProps) {
  const { mode, switchMode } = useAuthMode();

  return (
    <>
      <Show when="signed-in">{children}</Show>
      <Show when="signed-out">
        <div className="fixed inset-0 z-[100] bg-[#0b0b0c] text-[#efefe4] overflow-y-auto flex flex-col">
          <AuthBrand />

          <div className="flex-1 flex flex-col items-center justify-center px-4 py-10">
            <div className="mb-6 text-center">
              <h1
                className="text-2xl font-medium tracking-tight text-[#efefe4]"
                style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
              >
                {mode === 'signup' ? 'Create your HyperDesign account' : 'Sign in to HyperDesign'}
              </h1>
              <p className="mt-1.5 text-sm text-neutral-400">
                Continue to the SystemDesignSimulation Studio
              </p>
            </div>

            <AuthModeToggle mode={mode} onSwitch={switchMode} />

            {mode === 'signup' ? (
              <SignUp
                routing="hash"
                forceRedirectUrl="/studio.html"
                signInForceRedirectUrl="/studio.html"
              />
            ) : (
              <SignIn
                routing="hash"
                forceRedirectUrl="/studio.html"
                signUpForceRedirectUrl="/studio.html"
              />
            )}
          </div>
        </div>
      </Show>
    </>
  );
}
