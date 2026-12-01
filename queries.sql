-- Run with: npx wrangler d1 execute website-visits --remote --file=queries.sql
-- (or paste one query at a time with --command "...")

-- Latest human visits
SELECT ts, path, city, country, as_org, institution, source
FROM visits WHERE is_bot = 0 ORDER BY id DESC LIMIT 50;

-- Which schools have visited
SELECT institution, COUNT(*) AS views, COUNT(DISTINCT ip_hash) AS visitors, MAX(ts) AS last_seen
FROM visits WHERE institution IS NOT NULL AND is_bot = 0
GROUP BY institution ORDER BY last_seen DESC;

-- Any education network not on your list (add these to src/institutions.js)
SELECT as_org, city, country, COUNT(*) AS views
FROM visits WHERE is_education = 1 AND institution IS NULL AND is_bot = 0
GROUP BY as_org, city, country ORDER BY views DESC;

-- Views per tagged link (e.g. resume sent to a given school as ?s=yale)
SELECT source, COUNT(*) AS views, MAX(ts) AS last_seen
FROM visits WHERE source IS NOT NULL AND is_bot = 0 GROUP BY source ORDER BY last_seen DESC;

-- Top locations
SELECT country, city, COUNT(*) AS views
FROM visits WHERE is_bot = 0 GROUP BY country, city ORDER BY views DESC LIMIT 25;
