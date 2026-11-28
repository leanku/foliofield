---
title: "MySQL 深分页优化"
description: "理解 LIMIT 深分页问题及其优化方式。"
date: 2026-09-09
tags: ["MySQL", "Database"]
locale: zh
translationKey: mysql-pagination
draft: false
---

深分页的瓶颈通常不在返回的行数，而在数据库为了跳过前面记录所做的工作。
