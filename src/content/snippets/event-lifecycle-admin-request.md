---
title: "Event Lifecycle: Admin Request"
description: "Masa CMS event lifecycle of a admin request"
language: "cfscript"
---

onGlobalRequestStart
onAdminRequestStart
    onAdminHTMLHeadRender // renders just before the closing </head> tag
onAdminMFAChallengeRender // Multi-factor Auth area of login screen
    onDashboardReplacement // render a completely new dashboard
    onDashboardPrimaryTop // renders in the top of the dashboard
    onDashboardPrimaryBottom // renders in the bottom of the dashboard
    onDashboardSidebarTop // renders in the top of the dashboard sidebar
onDashboardSidebarBottom // renders in the bottom of the dashboard sidebar
onAdminNavMainRender // render additional main nav menu items
onFEToolbarExtensionRender // render additional front-end toolbar menu items
on{Type}SecondaryNavRender
    on{Type}{Subtype}SecondaryNavRender
on{Type}{Subtype}NewContentMenuRender
    onNewContentMenuRender
    onAdminHTMLFootRender // renders just before the closing </body> tag
    onAdminRequestEnd
onGlobalRequestEnd

 // https://docs.murasoftware.com/v7/mura-developers/mura-events/event-lifecycles/admin-request-lifecycle/
