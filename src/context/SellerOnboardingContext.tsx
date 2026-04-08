import {
  createContext,
  useContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

import type { SellerOnboardingState } from '../types/onboarding';

type SellerOnboardingContextValue = {
  sellerOnboardingState: SellerOnboardingState;
  setSellerOnboardingState: Dispatch<SetStateAction<SellerOnboardingState>>;
  isSubmitting: boolean;
  submitError: string | null;
  clearSubmitError: () => void;
};

const SellerOnboardingContext = createContext<
  SellerOnboardingContextValue | undefined
>(undefined);

type SellerOnboardingProviderProps = SellerOnboardingContextValue & {
  children: ReactNode;
};

export function SellerOnboardingProvider({
  children,
  ...value
}: SellerOnboardingProviderProps) {
  return (
    <SellerOnboardingContext.Provider value={value}>
      {children}
    </SellerOnboardingContext.Provider>
  );
}

export function useSellerOnboarding() {
  const context = useContext(SellerOnboardingContext);

  if (!context) {
    throw new Error(
      'useSellerOnboarding must be used within a SellerOnboardingProvider.'
    );
  }

  return context;
}
