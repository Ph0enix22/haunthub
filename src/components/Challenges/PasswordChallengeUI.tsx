import { PasswordChallenge } from '../../types/challenges';

interface PasswordChallengeUIProps {
  challenge: PasswordChallenge;
  onSubmit: (answer: any) => Promise<void>;
  submitting: boolean;
}

export const PasswordChallengeUI = ({ challenge }: PasswordChallengeUIProps) => {
  return (
    <div className="p-8 text-center text-gray-400">
      <h2 className="text-2xl font-bold text-white mb-4">{challenge.title}</h2>
      <p>Password Cracking UI - Coming Soon</p>
    </div>
  );
};
