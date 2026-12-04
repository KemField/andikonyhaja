import { useState, useEffect, useCallback, type FormEvent } from 'react';
import {
  deleteOwnComment,
  getRecipeCommunitySnapshot,
  submitRecipeComment,
  submitRecipeRating,
  type RecipeCommunitySnapshot,
} from '../services/api/communityService';

export function useRecipeCommunity(recipeId: string, isPublic: boolean) {
  const [snapshot, setSnapshot] = useState<RecipeCommunitySnapshot>(() =>
    getRecipeCommunitySnapshot(recipeId)
  );
  const [authorName, setAuthorName] = useState<string>('');
  const [commentBody, setCommentBody] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [reportedIds, setReportedIds] = useState<string[]>([]);

  useEffect(() => {
    setSnapshot(getRecipeCommunitySnapshot(recipeId));
    setErrorMessage('');
    setStatusMessage('');
  }, [recipeId]);

  const handleRate = useCallback(
    (score: number) => {
      if (!isPublic) return;
      const result = submitRecipeRating(recipeId, score);
      if (!result.ok) {
        setErrorMessage(result.errorMessage);
        return;
      }
      setSnapshot(result.snapshot);
      setErrorMessage('');
      setStatusMessage(`Értékelés rögzítve (${score} csillag).`);
    },
    [recipeId, isPublic]
  );

  const handleSubmitComment = useCallback(
    (event: FormEvent) => {
      event.preventDefault();
      if (!isPublic) return;
      const result = submitRecipeComment(recipeId, authorName, commentBody);
      if (!result.ok) {
        setErrorMessage(result.errorMessage);
        return;
      }
      setSnapshot(result.snapshot);
      setCommentBody('');
      setErrorMessage('');
      setStatusMessage('Hozzászólás közzétéve.');
    },
    [recipeId, isPublic, authorName, commentBody]
  );

  const handleDeleteComment = useCallback(
    (commentId: string) => {
      setSnapshot(deleteOwnComment(recipeId, commentId));
      setStatusMessage('Saját hozzászólás törölve.');
    },
    [recipeId]
  );

  const handleReportComment = useCallback((commentId: string) => {
    setReportedIds((prev) => (prev.includes(commentId) ? prev : [...prev, commentId]));
  }, []);

  return {
    rating: snapshot.rating,
    userVote: snapshot.userVote,
    comments: snapshot.comments,
    authorName,
    commentBody,
    errorMessage,
    statusMessage,
    reportedIds,
    setAuthorName,
    setCommentBody,
    handleRate,
    handleSubmitComment,
    handleDeleteComment,
    handleReportComment,
  };
}
