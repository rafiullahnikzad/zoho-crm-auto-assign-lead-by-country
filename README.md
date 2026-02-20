# 🌍 zoho-crm-auto-assign-lead-by-country

> **Zoho CRM Deluge Script** — Automatically assign leads to regional sales reps based on the Lead's country field.

![Zoho CRM](https://img.shields.io/badge/Zoho%20CRM-Custom%20Function-4f46e5?style=flat-square)
![Deluge](https://img.shields.io/badge/Language-Deluge-059669?style=flat-square)
![Trigger](https://img.shields.io/badge/Trigger-On%20Create%20(Lead)-f59e0b?style=flat-square)

---

## ❓ Problem This Solves

**Voted one of the most common Zoho CRM pain points in the community:**

When leads come in from multiple countries or regions, CRM admins manually re-assign each lead to the correct regional sales rep. This:
- Wastes admin time daily
- Causes lead response delays (leads go cold fast)
- Creates errors when the wrong rep is assigned

---

## ✅ What This Script Does

The moment a new Lead is created in Zoho CRM, this function:
1. Reads the **Country** field of the lead
2. Looks up the correct **Sales Rep (Owner)** for that country
3. **Automatically updates** the Lead Owner — zero manual effort

---

## ⚙️ Setup Instructions

### Step 1 — Create the Custom Function
1. Go to **Setup → Automation → Actions → Functions**
2. Click **+ New Function**
3. Name: `Auto_Assign_Lead_By_Country`
4. Module: **Leads**
5. Paste the code from `auto_assign_lead_by_country.js`

### Step 2 — Configure Arguments
| Argument Name | Data Type | CRM Field |
|---|---|---|
| `lead_id` | String | `Leads.ID` |

### Step 3 — Create Workflow Rule
1. Go to **Setup → Automation → Workflow Rules → Create Rule**
2. Module: **Leads** | Trigger: **A record is Created**
3. Condition: All leads (or add specific criteria)
4. Instant Actions → **Custom Function** → Select your function

### Step 4 — Update Owner IDs
In the script, replace the placeholder IDs with real User IDs:
```
Go to Setup → Users → click a user → the ID is in the browser URL
e.g. https://crm.zoho.com/crm/org123/settings/users/111111000000012345
```

---

## 📋 Code Walkthrough

```deluge
// Fetch the lead
lead = zoho.crm.getRecordById("Leads", lead_id.toLong());
country = lead.get("Country");

// Map country to owner
countryMap = map();
countryMap.put("United States", "YOUR_USER_ID");
...

// Update the lead owner
updateMap.put("Owner", ownerMap);
zoho.crm.updateRecord("Leads", lead_id.toLong(), updateMap);
```

---

## 💡 Customization Tips

- Add more countries to the `countryMap` as needed
- You can also map by **State**, **Lead Source**, or **Industry**
- Combine with a notification email to alert the assigned rep

---

## 👨‍💻 Author
**Rafiullah Nikzad** | Senior Zoho Developer @ CloudZ Technologies
🌐 [rafiullahnikzad.netlify.app](https://rafiullahnikzad.netlify.app)
