---
title: "Add user to user group"
description: "Loads or creates a user group and adds a user to it"
language: "cfscript"
---

local.userGroup = application.serviceFactory.getBean("user").loadBy(
	groupname = "Standarduser",
	siteId = m.event("siteId")
);

if (local.userGroup.getIsNew()) {
  local.userGroup.setSiteID(m.event("siteId"));
  local.userGroup.setGroupname("Standarduser");
  local.userGroup.setIsPublic(1);
  local.userGroup.setType(1);
  local.userGroup.save();
}

local.user.setGroupId(local.userGroup.getUserId(), true);
