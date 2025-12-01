import axios from 'axios';
import { Challenge, ChallengeSubmission, ChallengeResult } from '../types/challenges';
import { RoomId } from '../store/gameStore';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const AI_API_URL = import.meta.env.VITE_AI_API_URL || 'http://localhost:8000';

// ============================================================================
// CHALLENGE FETCHING
// ============================================================================

export const fetchRoomChallenges = async (roomId: RoomId): Promise<Challenge[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/challenges/${roomId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    return response.data.challenges;
  } catch (error) {
    console.error('Failed to fetch challenges:', error);
    throw new Error('Unable to load challenges. The spirits are restless...');
  }
};

export const fetchChallenge = async (challengeId: string): Promise<Challenge> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/challenges/single/${challengeId}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    });
    return response.data.challenge;
  } catch (error) {
    console.error('Failed to fetch challenge:', error);
    throw new Error('Challenge not found in the haunted archives...');
  }
};

// ============================================================================
// CHALLENGE SUBMISSION
// ============================================================================

export const submitChallenge = async (
  submission: ChallengeSubmission
): Promise<ChallengeResult> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/challenges/submit`,
      submission,
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
    return response.data.result;
  } catch (error) {
    console.error('Failed to submit challenge:', error);
    throw new Error('Submission failed. Try again, mortal...');
  }
};

// ============================================================================
// AI-POWERED CHALLENGE GENERATION
// ============================================================================

export const generatePhishingEmail = async (difficulty: string): Promise<any> => {
  try {
    const response = await axios.post(`${AI_API_URL}/generate-phishing`, {
      difficulty,
      context: 'corporate'
    });
    return response.data;
  } catch (error) {
    console.error('AI generation failed:', error);
    throw new Error('The AI spirits are silent...');
  }
};

export const analyzeNetworkTraffic = async (trafficData: any[]): Promise<any> => {
  try {
    const response = await axios.post(`${AI_API_URL}/analyze-network`, {
      traffic: trafficData
    });
    return response.data;
  } catch (error) {
    console.error('Network analysis failed:', error);
    throw new Error('Traffic analysis failed...');
  }
};

// ============================================================================
// HINT SYSTEM
// ============================================================================

export const requestHint = async (challengeId: string, hintIndex: number): Promise<string> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/challenges/hint`,
      { challengeId, hintIndex },
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
    return response.data.hint;
  } catch (error) {
    console.error('Failed to fetch hint:', error);
    throw new Error('No hints available from the spirits...');
  }
};

// ============================================================================
// PROGRESS TRACKING
// ============================================================================

export const syncProgress = async (progressData: any): Promise<void> => {
  try {
    await axios.post(
      `${API_BASE_URL}/progress/sync`,
      progressData,
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    );
  } catch (error) {
    console.error('Failed to sync progress:', error);
    // Non-critical, fail silently
  }
};
