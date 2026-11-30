import { AuthBackground } from '@/features/auth/components/authBackground';
import { AuthFooter } from '@/features/auth/components/authFooter';
import { AuthHeader } from '@/features/auth/components/authHeader';
import { CreateAccountForm } from '@/features/auth/components/createAccountForm';
import { PlanSummary } from '@/features/auth/components/planSummary';
import { SignupStepper } from '@/features/auth/components/signupStepper';
import { TrustBadges } from '@/features/auth/components/trustBadges';

export default function CreateAccountScreen() {
  return (
    <AuthBackground>
      <AuthHeader />
      <PlanSummary />
      <SignupStepper current={0} />
      <CreateAccountForm />
      <TrustBadges />
      <AuthFooter />
    </AuthBackground>
  );
}
