---
id: "management"
title: "User Management"
subtitle: "User accounts and access control"
order: 2
---

# User Management

**Last updated:** January 12, 2026

## Overview

User data is stored in Supabase. This page provides tools for managing user accounts, monitoring status, and controlling access.

---

## User Statuses

| Status | Description | Indicator |
|--------|-------------|-----------|
| Active | Currently engaged with the platform | Green |
| Inactive | Account exists but not actively using | Gray |
| Pending | Awaiting verification or setup completion | Yellow |

---

## Sample User Data

| User | Email | Status | Role | Sessions | Last Active | Joined |
|------|-------|--------|------|----------|-------------|--------|
| Erez | erez@example.com | Active | Admin | 142 | Just now | Dec 2024 |
| Test User | user2@example.com | Active | User | 23 | 2 hours ago | Jan 2026 |
| Demo Account | demo@example.com | Inactive | User | 5 | 3 days ago | Jan 2026 |

---

## Key Metrics

| Metric | Value |
|--------|-------|
| Total Users | 3 |
| Active Users | 2 |
| Total Sessions | 170 |

---

## User Roles

### Admin
- Full access to all features
- Can manage other users
- Access to analytics and settings

### User
- Standard access to platform features
- Personal workspace management
- Chat and document creation

---

## Actions Available

- **Search users** - Find users by name or email
- **Filter by status** - View active, inactive, or pending users
- **View details** - See user activity and session history
- **Manage roles** - Assign or change user permissions

---

## Notes

User management functionality is integrated with Supabase Auth. For security reasons, sensitive operations like password resets and account deletions are handled through the admin provisioning system at `/admin`.
