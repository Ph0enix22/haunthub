import { useState, useEffect, useCallback } from 'react';
import { Challenge, ChallengeSubmission, ChallengeResult } from '../types/challenges';
import { useGameStore } from '../store/gameStore';
import { fetchChallenge, submitChallenge, requestHint } from '../services/challengeService';

// ============================================================================
// CHALLENGE HOOK
// ============================================================================

export const useChallenge = (challengeId: string) => {
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ChallengeResult | null>(null);
  const [startTime] = useState(Date.now());
  const [hintsUsed, setHintsUsed] = useState(0);
  const [revealedHints, setRevealedHints] = useState<string[]>([]);

  const { 
    completeChallenge, 
    addSoulPoints, 
    incrementStreak, 
    resetStreak,
    currentRoom 
  } = useGameStore();

  // Load challenge
  useEffect(() => {
    const loadChallenge = async () => {
      try {
        setLoading(true);
        const data = await fetchChallenge(challengeId);
        setChallenge(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load challenge');
      } finally {
        setLoading(false);
      }
    };

    loadChallenge();
  }, [challengeId]);

  // Submit answer
  const submit = useCallback(async (answer: string | string[] | Record<string, any>) => {
    if (!challenge) return;

    setSubmitting(true);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    const submission: ChallengeSubmission = {
      challengeId: challenge.id,
      answer,
      timeSpent,
      hintsUsed
    };

    try {
      const challengeResult = await submitChallenge(submission);
      setResult(challengeResult);

      if (challengeResult.correct) {
        // Update game state
        completeChallenge(currentRoom, challenge.id, challengeResult.score, timeSpent);
        addSoulPoints(challengeResult.soulPointsEarned);
        incrementStreak();
      } else {
        resetStreak();
      }

      return challengeResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
      return null;
    } finally {
      setSubmitting(false);
    }
  }, [challenge, startTime, hintsUsed, completeChallenge, addSoulPoints, incrementStreak, resetStreak, currentRoom]);

  // Request hint
  const getHint = useCallback(async () => {
    if (!challenge || !challenge.hints || hintsUsed >= challenge.hints.length) return null;

    try {
      const hint = await requestHint(challenge.id, hintsUsed);
      setHintsUsed(prev => prev + 1);
      setRevealedHints(prev => [...prev, hint]);
      return hint;
    } catch (err) {
      console.error('Failed to get hint:', err);
      return null;
    }
  }, [challenge, hintsUsed]);

  // Calculate time remaining
  const getTimeRemaining = useCallback(() => {
    if (!challenge?.timeLimit) return null;
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    return Math.max(0, challenge.timeLimit - elapsed);
  }, [challenge, startTime]);

  return {
    challenge,
    loading,
    error,
    submitting,
    result,
    submit,
    getHint,
    hintsUsed,
    revealedHints,
    availableHints: challenge?.hints?.length || 0,
    getTimeRemaining,
    timeSpent: Math.floor((Date.now() - startTime) / 1000)
  };
};

// ============================================================================
// ROOM CHALLENGES HOOK
// ============================================================================

export const useRoomChallenges = (roomId: string) => {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { rooms } = useGameStore();
  const roomState = rooms[roomId as keyof typeof rooms];

  useEffect(() => {
    const loadChallenges = async () => {
      try {
        setLoading(true);
        const { fetchRoomChallenges } = await import('../services/challengeService');
        const data = await fetchRoomChallenges(roomId as any);
        setChallenges(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load challenges');
      } finally {
        setLoading(false);
      }
    };

    if (roomState?.unlocked) {
      loadChallenges();
    }
  }, [roomId, roomState?.unlocked]);

  const completedChallenges = roomState?.challenges.filter(c => c.completed) || [];
  const completionRate = challenges.length > 0 
    ? (completedChallenges.length / challenges.length) * 100 
    : 0;

  return {
    challenges,
    loading,
    error,
    completedChallenges,
    completionRate,
    totalChallenges: challenges.length
  };
};
