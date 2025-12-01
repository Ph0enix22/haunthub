import { Challenge } from '../../types/challenges';
import { PhishingChallengeUI } from './PhishingChallengeUI';
import { AnomalyChallengeUI } from './AnomalyChallengeUI.tsx';
import { PasswordChallengeUI } from './PasswordChallengeUI.tsx';

// ============================================================================
// CHALLENGE RENDERER - Routes to specific challenge UI
// ============================================================================

interface ChallengeRendererProps {
  challenge: Challenge;
  onSubmit: (answer: any) => Promise<void>;
  submitting: boolean;
}

export const ChallengeRenderer = ({ challenge, onSubmit, submitting }: ChallengeRendererProps) => {
  switch (challenge.type) {
    case 'phishing-detection':
      return <PhishingChallengeUI challenge={challenge} onSubmit={onSubmit} submitting={submitting} />;
    
    case 'anomaly-detection':
      return <AnomalyChallengeUI challenge={challenge} onSubmit={onSubmit} submitting={submitting} />;
    
    case 'password-cracking':
      return <PasswordChallengeUI challenge={challenge} onSubmit={onSubmit} submitting={submitting} />;
    
    // Add more challenge types as needed
    default:
      return (
        <div className="p-8 text-center text-gray-400">
          <p>Challenge type "{challenge.type}" not yet implemented</p>
          <p className="text-sm mt-2">Coming soon to the haunted mansion...</p>
        </div>
      );
  }
};
