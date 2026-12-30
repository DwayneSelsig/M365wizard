---
title: Govern Sharing In SharePoint
sidebar_position: 5
roles: [KeyUser, IT]
level: intermediate
license: ""
tags: [admin, governance, sharepoint, sharing, permissions]
accent: default
prereqs: []
---

# Govern Sharing In SharePoint

Decide who can share on each site before it goes live. Agree on the recipients and the link types people can use. Specify who reviews access and when.

Disabling sharing everywhere can cause the same delays as on a file server. Colleagues have to wait for someone to grant access. If everyone can share everything, site owners can lose track of who has access and why.

## Start With The Site And Ownership Model

For central access management, agree on who can add and remove members. Moving files from Teams to another SharePoint site won't transfer that responsibility automatically. Choose how to manage access based on the site type.

- Manage a group-connected team site's owners and members primarily through its Microsoft 365 group or Team.
- For a communication site or another site without a Microsoft 365 group, use the SharePoint Owners, Members, and Visitors groups.
- Use centrally managed Microsoft Entra security groups when an organizational process determines membership.
- Assign at least two suitable owners. Record who may approve access and exceptions to sharing rules.

Do not manage a group-connected site as if it were independent from its Microsoft 365 group. Users added directly to the SharePoint site do not automatically receive access to the other group services. See [sharing and permissions in the SharePoint modern experience](https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions).

## Choose A Sharing Pattern

```mermaid
flowchart TD
    Need{What is the highest-risk collaboration need?}
    Need -->|Broad internal| Open[Open internal collaboration<br/>Members share within defined boundaries]
    Need -->|Controlled internal| Controlled[Controlled internal use<br/>Owners share and approve access]
    Need -->|External partners| External[External collaboration<br/>Separate site and named guests]
    Need -->|Sensitive or regulated| Sensitive[Sensitive information<br/>Separate boundary and owners-only sharing]
```

| Information pattern | Recommended membership and sharing model |
| --- | --- |
| Open internal collaboration | Let members share within defined tenant and site boundaries. Use groups and inherited access for the stable audience. |
| Controlled internal use | Let owners share files, folders, and the site. Route access requests to accountable owners and use named groups for recurring access. |
| External collaboration | Use a separate, clearly owned site. Prefer named recipients, review guests and links, set end dates, and restrict partner domains where appropriate. |
| Sensitive or regulated information | Use a separate security boundary, disable external sharing, limit sharing to owners, and add applicable Purview or site-access controls. |

Review the sharing rules when the site's purpose, audience, or owner changes. Do the same if the information becomes more or less sensitive.

## Apply Controls In Layers

Keep the rules simple enough for site owners to explain how someone got access.

1. **Tenant settings** define the most permissive sharing available to SharePoint and OneDrive.
2. **Site settings** can be more restrictive for external sharing, guest expiration, the default link type, and the default permission.
3. **Membership** gives the stable audience access through Microsoft 365 groups, SharePoint groups, or Microsoft Entra security groups.
4. **Sharing permissions** determine whether members can share files and folders or only site owners can share and process access requests.
5. **Information controls** can classify, protect, monitor, or restrict sensitive activity.

A site setting cannot be more permissive than the tenant setting. Use [site-level sharing settings](https://learn.microsoft.com/en-us/sharepoint/change-external-sharing-site) and [access-request settings](https://support.microsoft.com/en-us/sharepoint/sharepoint-sharing-and-permissions/set-up-and-manage-access-requests) to implement the selected pattern.

## Understand Sharing Links

| Link type | Access effect | Main caution |
| --- | --- | --- |
| **People with existing access** | Does not grant new access | Recipients still need access through membership or another permission. |
| **Specific people** | Grants access only to the named recipients | Review the named access when the work or relationship ends. |
| **People in your organization** | Grants access to anyone in the organization who receives the link | A forwarded link can create a much broader internal audience than the owner intended. |
| **Anyone** | Grants anonymous access to anyone who receives the link | Recipients do not authenticate, so access cannot be reliably attributed to a person. |

Choose the safest practical default link type for each site. This reduces mistakes. Check which other link types users can select before sharing.

:::warning[Do Not Build A Permission Web]

Sharing a file or folder can create a unique permission scope that no longer follows its parent. Prefer groups and inherited permissions for recurring access. When content needs a structurally different audience or owner, use a separate site instead of a deep tree of exceptions.

See [Microsoft's guidance for managing permission scopes](https://learn.microsoft.com/en-us/sharepoint/manage-permission-scope).

:::

## Separate Baseline And Advanced Controls

Use baseline controls first:

- clear site boundaries and accountable owners;
- SharePoint, Microsoft 365, or Microsoft Entra groups;
- inherited permissions;
- owners-only sharing where the risk requires it;
- access requests, external-sharing settings, and safe link defaults;
- an exception process and scheduled review.

Add licensed capabilities when the risk and scale justify them:

- Microsoft Purview sensitivity labels can configure supported site and sharing settings;
- Data Loss Prevention can audit, warn, restrict, or block configured sensitive activities;
- data access governance reports can help identify broad or direct access;
- Restricted Access Control can require users to have both normal permission and membership in an approved control group.

Restricted Access Control requires SharePoint Advanced Management. It can stop access through a direct permission or shared link for users outside the approved group, and search and Copilot honor that restriction. Verify prerequisites in the [Restricted Access Control documentation](https://learn.microsoft.com/en-us/sharepoint/restricted-access-control).

Assign owners and remove excessive permissions before using Purview to classify and protect information. [Sensitivity labels for groups and sites](https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites) do not automatically label the files inside them. On supported sites and documents, a label can [set a safer default sharing link](https://learn.microsoft.com/en-us/purview/sensitivity-labels-default-sharing-link). Users can still select another link type if the sharing rules allow it.

## Protect Downloads And Synced Copies

Removing someone's SharePoint access may leave a downloaded copy readable. [Files On-Demand](https://support.microsoft.com/en-us/onedrive/save-disk-space-with-onedrive-files-on-demand-for-windows) can keep files online until someone opens them. Users can also keep files offline. Apps can trigger a download when they open an online-only file.

Require managed devices with encryption and screen locking for local copies. [Restrict access from unmanaged devices](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices). Agree on what IT can do remotely during incidents such as device loss.

For sensitive files, consider sensitivity labels that apply encryption or [Endpoint DLP](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about). Classification alone cannot control who opens a downloaded copy.

With the required license, you can [extend current SharePoint permissions to supported files](https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-extend-permissions). This library setting applies when users download, copy, or move files. To open a file protected this way, users must connect to the original site. Test the file types and apps your team uses, especially if people work offline.

Do not enable synchronization for every site by default. Before you approve it, document the task and [which folders the team needs in File Explorer](../scenarios/onedrive-sharepoint-sync-problems.md). Use Files On-Demand and check current item and path limits. Include local-copy removal in leaver and lost-device procedures. The [file-server migration guide](./migrate-file-server-to-sharepoint.md) provides the operational checklist.

## Review Ownership And Access

Define the operational responsibilities:

- the **business owner** decides the intended audience and acceptable sharing;
- the **site owners** manage approved access, requests, links, and exceptions;
- **IT** configures tenant and site boundaries, reporting, support, and escalation;
- **identity management** maintains authoritative identities and managed group membership;
- the **information or compliance owner** defines additional classification, protection, retention, and evidence requirements.

At the agreed review date, confirm:

- that the site still has a valid purpose and at least two suitable owners;
- that members, visitors, guests, and direct access are still justified;
- that sharing links and access requests have accountable owners;
- that unique permissions and exceptions remain necessary;
- that external-sharing, link-default, and sensitivity settings still match the content;
- that inactive or obsolete information has an approved lifecycle decision.

## Prepare For Copilot And Search

Microsoft 365 Copilot and organization-wide search respect existing permissions. They do not grant new access, but they can make information that a user can already access easier to discover and reuse.

Before a broad Copilot rollout, identify ownerless or inactive sites, broad organization access, direct permissions, old links, guests, and sensitive information with weak protection. Correct access and sharing first, then use Purview and applicable SharePoint governance capabilities as additional safeguards. Follow Microsoft's [secure and governed data foundation for Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/secure-govern-copilot-foundational-deployment-guidance).

## Official Microsoft Documentation

- [Sharing and permissions in the SharePoint modern experience](https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions)
- [Change the sharing settings for a site](https://learn.microsoft.com/en-us/sharepoint/change-external-sharing-site)
- [Set up and manage access requests](https://support.microsoft.com/en-us/sharepoint/sharepoint-sharing-and-permissions/set-up-and-manage-access-requests)
- [Manage permission scopes in SharePoint](https://learn.microsoft.com/en-us/sharepoint/manage-permission-scope)
- [Restrict SharePoint site access](https://learn.microsoft.com/en-us/sharepoint/restricted-access-control)
- [Use sensitivity labels to configure the default sharing link](https://learn.microsoft.com/en-us/purview/sensitivity-labels-default-sharing-link)
- [Control access from unmanaged devices](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices)
- [Extend SharePoint permissions to downloaded documents](https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-extend-permissions)
- [Learn about Endpoint Data Loss Prevention](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about)
- [Restrictions and limitations in OneDrive and SharePoint](https://support.microsoft.com/en-us/onedrive/restrictions-and-limitations-in-onedrive-and-sharepoint)

## Related Guides

- [Permissions And Ownership](./permissions-and-ownership.md)
- [External Sharing](./external-sharing.md)
- [From File Server To SharePoint: Copy Or Reorganize?](./migrate-file-server-to-sharepoint.md)
- [SharePoint Content: Sites, Libraries, Lists, And Permissions](../services/sharepoint/sharepoint-content-structure.md)
- [Which Microsoft Purview Solution Should You Use?](../decisions/which-purview-solution-should-you-use.md)
