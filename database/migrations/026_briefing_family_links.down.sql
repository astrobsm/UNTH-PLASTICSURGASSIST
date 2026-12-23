-- Undo 026: removes family briefing links, their frozen copies and their log.
DROP TABLE IF EXISTS briefing_family_link_log;
DROP FUNCTION IF EXISTS briefing_family_link_log_append_only();
DROP TABLE IF EXISTS briefing_family_links;
