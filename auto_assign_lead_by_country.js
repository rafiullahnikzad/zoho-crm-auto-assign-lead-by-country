// ============================================================
// ZOHO CRM — DELUGE SCRIPT
// Title   : Auto-Assign Lead Owner by Country
// Trigger : Workflow Rule → On Create (Leads module)
// Author  : Rafiullah Nikzad | CloudZ Technologies
// GitHub  : github.com/rafiullahnikzad
// ============================================================
//
// PROBLEM THIS SOLVES:
// When leads come in from multiple countries, CRM admins
// manually re-assign each lead to the correct regional rep.
// This wastes time and causes delays. Leads go cold.
//
// SOLUTION:
// This function automatically assigns the lead to the right
// sales rep based on the Lead's country field, the moment
// the lead is created in Zoho CRM.
//
// HOW TO SET UP:
// 1. Go to Setup → Automation → Workflow Rules → Create Rule
// 2. Module: Leads | Trigger: On Create
// 3. Add Instant Action → Custom Function
// 4. Paste this script, map argument: lead_id = Leads.ID
// ============================================================

void autoAssignLeadByCountry(string lead_id)
{
    // ── Step 1: Fetch the lead record ──────────────────────
    lead = zoho.crm.getRecordById("Leads", lead_id.toLong());
    country = lead.get("Country");

    // ── Step 2: Country → Owner ID mapping ────────────────
    // Replace the User IDs below with your actual CRM User IDs
    // Go to: Setup → Users → click a user → copy ID from URL
    countryMap = map();
    countryMap.put("United States",     "111111000000012345");
    countryMap.put("United Kingdom",    "111111000000012346");
    countryMap.put("Afghanistan",       "111111000000012347");
    countryMap.put("United Arab Emirates", "111111000000012348");
    countryMap.put("Saudi Arabia",      "111111000000012349");
    countryMap.put("Germany",           "111111000000012350");
    countryMap.put("Australia",         "111111000000012351");

    // Default owner if country not in map
    defaultOwnerId = "111111000000012345";

    // ── Step 3: Look up the owner ID ──────────────────────
    assignedOwnerId = countryMap.get(country);
    if (assignedOwnerId == null || assignedOwnerId == "")
    {
        assignedOwnerId = defaultOwnerId;
    }

    // ── Step 4: Update the lead owner ─────────────────────
    updateMap = map();
    ownerMap = map();
    ownerMap.put("id", assignedOwnerId);
    updateMap.put("Owner", ownerMap);

    response = zoho.crm.updateRecord("Leads", lead_id.toLong(), updateMap);
    info "Lead " + lead_id + " assigned to owner " + assignedOwnerId;
    info "CRM Response: " + response;
}
