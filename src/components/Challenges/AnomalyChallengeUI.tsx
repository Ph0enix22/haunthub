import { AnomalyChallenge } from '../../types/challenges';

interface AnomalyChallengeUIProps {
  challenge: AnomalyChallenge;
  onSubmit: (answer: any) => Promise<void>;
  submitting: boolean;
}

export const AnomalyChallengeUI = ({ challenge }: AnomalyChallengeUIProps) => {
  return (
    <div className="p-8 text-center text-gray-400">
      <h2 className="text-2xl font-bold text-white mb-4">{challenge.title}</h2>
      <p>Anomaly Detection UI - Coming Soon</p>
    </div>
  );
};
