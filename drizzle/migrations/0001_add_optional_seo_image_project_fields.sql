ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS city text,
  ADD COLUMN IF NOT EXISTS area text,
  ADD COLUMN IF NOT EXISTS scope text,
  ADD COLUMN IF NOT EXISTS cover_image_alt text;

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS default_share_image_url text;

COMMENT ON COLUMN public.projects.city IS 'Optional project city used for project metadata.';
COMMENT ON COLUMN public.projects.area IS 'Optional project area used for project metadata.';
COMMENT ON COLUMN public.projects.scope IS 'Optional concise description of project scope used for metadata.';
COMMENT ON COLUMN public.projects.cover_image_alt IS 'Optional alternative text for the project cover image.';
COMMENT ON COLUMN public.site_settings.default_share_image_url IS 'Optional default social share image uploaded through the CMS.';