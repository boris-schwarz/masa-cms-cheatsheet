---
title: "Filter by `active` and `display`"
description: "When filtering a SQL-query by `dbo.tContent.active` and `dbo.tContent.display`, this is the correct approach"
language: "sql"
---

AND tContent.active = 1
AND (
	tContent.display = 1
	OR (
		tContent.display = 2
		AND tContent.displayStart <= GETDATE()
		AND (tContent.displayStop >= GETDATE() OR tContent.displayStop is NULL)
	)
)
