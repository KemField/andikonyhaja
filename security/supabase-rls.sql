-- ============================================================
-- Andi KonyhájA PWA — LANE B SUPABASE POSTGRESQL & RLS SÉMA
-- Összhangban: security/data-map.yaml (_SECURITY_AUDIT_SKILL.md)
-- ============================================================

-- 1. USER PROFILES (PII / allergén preferenciák védve)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL CHECK (char_length(display_name) BETWEEN 2 AND 40),
  default_diets TEXT[] NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "user_profiles_owner_select" ON public.user_profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "user_profiles_owner_insert" ON public.user_profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "user_profiles_owner_update" ON public.user_profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);
CREATE POLICY "user_profiles_owner_delete" ON public.user_profiles
  FOR DELETE USING (auth.uid() = id);

-- 2. RECIPES (Privát receptek szigorúan csak a szerzőnek)
CREATE TABLE IF NOT EXISTS public.recipes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 3 AND 120),
  subtitle TEXT NOT NULL CHECK (char_length(subtitle) BETWEEN 5 AND 240),
  category TEXT NOT NULL CHECK (category IN ('breakfast', 'lunch', 'dinner', 'dessert')),
  prep_minutes INTEGER NOT NULL CHECK (prep_minutes BETWEEN 1 AND 720),
  base_servings INTEGER NOT NULL CHECK (base_servings BETWEEN 1 AND 12),
  ingredients JSONB NOT NULL,
  steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  video_embed_url TEXT,
  is_public BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.recipes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "recipes_select_public_or_owner" ON public.recipes
  FOR SELECT USING (is_public = true OR auth.uid() = author_id);
CREATE POLICY "recipes_insert_owner" ON public.recipes
  FOR INSERT WITH CHECK (auth.uid() = author_id);
CREATE POLICY "recipes_update_owner" ON public.recipes
  FOR UPDATE USING (auth.uid() = author_id) WITH CHECK (auth.uid() = author_id);
CREATE POLICY "recipes_delete_owner" ON public.recipes
  FOR DELETE USING (auth.uid() = author_id);

-- 3. RECIPE DIETARY VARIATIONS (Kézzel megadott mentességek)
CREATE TABLE IF NOT EXISTS public.recipe_dietary_variations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  diet_tag TEXT NOT NULL CHECK (diet_tag IN ('glutenFree', 'lactoseFree', 'dairyFree', 'eggFree', 'sugarFree', 'vegan')),
  chef_note TEXT NOT NULL CHECK (char_length(chef_note) BETWEEN 5 AND 320),
  ingredients JSONB NOT NULL,
  UNIQUE (recipe_id, diet_tag)
);

ALTER TABLE public.recipe_dietary_variations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "variations_select_via_recipe" ON public.recipe_dietary_variations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.recipes r
      WHERE r.id = recipe_id AND (r.is_public = true OR r.author_id = auth.uid())
    )
  );
CREATE POLICY "variations_write_owner" ON public.recipe_dietary_variations
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.recipes r
      WHERE r.id = recipe_id AND r.author_id = auth.uid()
    )
  ) WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.recipes r
      WHERE r.id = recipe_id AND r.author_id = auth.uid()
    )
  );

-- 4. RECIPE COMMENTS (Csak publikus receptekre, szerző szerkesztheti/törölheti)
CREATE TABLE IF NOT EXISTS public.recipe_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  author_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL CHECK (char_length(author_name) BETWEEN 1 AND 40),
  body TEXT NOT NULL CHECK (char_length(body) BETWEEN 2 AND 800),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.recipe_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "comments_select_public_recipe" ON public.recipe_comments
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.recipes r WHERE r.id = recipe_id AND r.is_public = true)
  );
CREATE POLICY "comments_insert_auth_public_recipe" ON public.recipe_comments
  FOR INSERT WITH CHECK (
    auth.uid() = author_id AND
    EXISTS (SELECT 1 FROM public.recipes r WHERE r.id = recipe_id AND r.is_public = true)
  );
CREATE POLICY "comments_delete_owner" ON public.recipe_comments
  FOR DELETE USING (auth.uid() = author_id);

-- 5. RECIPE RATINGS (1-5 csillag, 1 felhasználó / 1 recept)
CREATE TABLE IF NOT EXISTS public.recipe_ratings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (recipe_id, user_id)
);

ALTER TABLE public.recipe_ratings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "ratings_select_public_recipe" ON public.recipe_ratings
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.recipes r WHERE r.id = recipe_id AND r.is_public = true)
  );
CREATE POLICY "ratings_upsert_owner_public_recipe" ON public.recipe_ratings
  FOR ALL USING (auth.uid() = user_id)
  WITH CHECK (
    auth.uid() = user_id AND
    EXISTS (SELECT 1 FROM public.recipes r WHERE r.id = recipe_id AND r.is_public = true)
  );

-- 6. WEEKLY MEAL PLANS (Szigorúan privát felhasználói terv)
CREATE TABLE IF NOT EXISTS public.weekly_meal_plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  day_key TEXT NOT NULL CHECK (day_key IN ('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday')),
  slot TEXT NOT NULL CHECK (slot IN ('breakfast', 'lunch', 'dinner')),
  recipe_id UUID NOT NULL REFERENCES public.recipes(id) ON DELETE CASCADE,
  selected_diet TEXT NOT NULL,
  servings SMALLINT NOT NULL CHECK (servings BETWEEN 1 AND 12)
);

ALTER TABLE public.weekly_meal_plans ENABLE ROW LEVEL SECURITY;

CREATE POLICY "meal_plans_owner_only" ON public.weekly_meal_plans
  FOR ALL USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- 7. DAILY MENU SELECTIONS (Csak szerveroldali service_role / Edge Function írhatja)
CREATE TABLE IF NOT EXISTS public.daily_menu_selections (
  menu_date DATE PRIMARY KEY,
  breakfast_recipe_id UUID NOT NULL REFERENCES public.recipes(id),
  lunch_recipe_id UUID NOT NULL REFERENCES public.recipes(id),
  dinner_recipe_id UUID NOT NULL REFERENCES public.recipes(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.daily_menu_selections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "daily_menu_public_read" ON public.daily_menu_selections
  FOR SELECT USING (true);
-- INSERT / UPDATE / DELETE policy szándékosan NINCS kliens szerepkörre (DENY_ALL_CLIENT_ROLES).
