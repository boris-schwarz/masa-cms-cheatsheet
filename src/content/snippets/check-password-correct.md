---
title: "Check if password is correct"
description: "Validates a password against the stored BCrypt hash in `dbo.tUsers`"
language: "cfml"
---

<cfquery name="local.userData">
	SELECT
	  userName,
	  password
	FROM
	  tUsers
	WHERE
	  (userName = <cfqueryparam value="#m.currentUser('userName')#" cfsqltype="cf_sql_varchar">)
</cfquery>
<cfset local.isPasswordCorrect = application.utility.checkBCryptHash(form.password, local.userData.password)>
