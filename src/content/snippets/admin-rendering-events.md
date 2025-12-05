---
title: "Admin rendering events"
description: "All possible combinations for admin rendering event hooks"
language: "markdown"
---

onContent{tab}{top|bottom}Render
onBaseDefault{tab}{top|bottom}Render
onBase{subtype}{tab}{top|bottom}Render
on{type}{tab}{top|bottom}Render
on{type}{subtype}{tab}{top|bottom}Render

# Examples
* onPageTabBasicTopRender
* onFolderNewsTabCategorizationBottomRender

# type
This is your regular type, e.g. `Page`

# subtype (optional)
This is your regular type, e.g. `Default`

# top / bottom
Implies wether the code is inserted at the top or the bottom of the tab

# tab
tabBasic
tabSEO
tabAdvanced
tabCategorization
tabExtendedAttributes
tabLayoutObjects
tabListDisplayOptions
tabMobile
tabPublishing
tabTags
tabUsagereport
