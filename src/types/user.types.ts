import type { DietaryTag } from './recipe.types';

export interface UserProfile {
  id: string;
  displayName: string;
  defaultDiets: DietaryTag[];
  savedRecipeIds: string[];
}

export interface AuthSessionState {
  isAuthenticated: boolean;
  isLoading: boolean;
  profile: UserProfile | null;
}
