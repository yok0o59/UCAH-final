-- Attempt to drop the district column if it exists
DO $$
BEGIN
  IF EXISTS(SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'district') THEN
    ALTER TABLE public.commercants DROP COLUMN district;
    RAISE NOTICE 'Column district dropped from public.commercants';
  ELSE
    RAISE NOTICE 'Column district does not exist in public.commercants, no action taken for drop.';
  END IF;
END $$;

-- As an alternative, if you wanted to keep the column but make it nullable:
-- (Only run this if you did NOT run the drop command above and want to keep the column)
-- DO $$
-- BEGIN
--   IF EXISTS(SELECT 1 FROM information_schema.columns WHERE table_schema = 'public' AND table_name = 'commercants' AND column_name = 'district') THEN
--     ALTER TABLE public.commercants ALTER COLUMN district DROP NOT NULL;
--     RAISE NOTICE 'Column district in public.commercants is now nullable';
--   END IF;
-- END $$;

-- Verify there's no NOT NULL constraint on a district column if it somehow still exists
-- This is more of a check, the commands above should handle it.
SELECT conname, conrelid::regclass, confrelid::regclass, consrc
FROM pg_constraint
WHERE conrelid = 'public.commercants'::regclass AND consrc LIKE '%district%NOT NULL%';
