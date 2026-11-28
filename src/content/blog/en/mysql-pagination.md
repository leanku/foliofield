---
title: "Optimizing deep MySQL pagination"
description: "Understanding deep LIMIT pagination and practical alternatives."
date: 2026-09-09
tags: ["MySQL", "Database"]
locale: en
translationKey: mysql-pagination
draft: false
---

The cost of deep pagination is usually not the rows returned, but the work needed to skip preceding rows.
