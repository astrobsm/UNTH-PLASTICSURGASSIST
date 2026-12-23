-- Undo 025: removes team briefing links, their stored copies and their log.
DROP TABLE IF EXISTS briefing_link_log;
DROP FUNCTION IF EXISTS briefing_link_log_append_only();
DROP TABLE IF EXISTS briefing_team_links;
DROP TABLE IF EXISTS patient_briefings;
