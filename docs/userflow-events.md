# User Flow: Event Planning & Operator Assignment

## Overview
This document covers creating event instances from templates, assigning operators to checkpoints, and managing events through their lifecycle.

---

## 1. Accessing Events

### Navigation
```
Dashboard → Events (sidebar menu)
```

### Events Dashboard

```
┌─────────────────────────────────────────────────────────────┐
│ Events                           [+ Create New Event]        │
├─────────────────────────────────────────────────────────────┤
│ Filter: [All ▾]  Status: [All ▾]  Sort: [Date ▾]           │
├─────────────────────────────────────────────────────────────┤
│ 📅 Upcoming Events                                          │
├─────────────────────────────────────────────────────────────┤
│ Brisbane Trail Marathon 2025                    🟢 READY    │
│ April 27, 2025 • 06:00 start                               │
│ 18 / 18 operators assigned • Base: 2 operators             │
│ [View Details] [Generate PDF] [Edit]                        │
├─────────────────────────────────────────────────────────────┤
│ Mt Glorious Mountain Trails 2025            🟡 PLANNING     │
│ November 10, 2025 • 07:00 start                            │
│ 10 / 15 operators assigned • ⚠️ 5 positions open           │
│ [View Details] [Assign Operators] [Edit]                   │
├─────────────────────────────────────────────────────────────┤
│ 📋 Past Events                                              │
├─────────────────────────────────────────────────────────────┤
│ Lake Manchester Trail 2024                  🔵 COMPLETED    │
│ August 17, 2024 • All operators assigned                   │
│ [View Details] [View PDF Archive] [Clone Event]            │
└─────────────────────────────────────────────────────────────┘
```

**Status Indicators:**
- 🟢 READY - All operators assigned, ready for PDF generation
- 🟡 PLANNING - Some positions unfilled
- 🔴 DRAFT - Just created, no assignments
- 🔵 COMPLETED - Event finished, archived
- ⚫ CANCELLED - Event cancelled

---

## 2. Creating Event from Template

### Step 2.1: Initiate Event Creation

Click **"+ Create New Event"** button

### Step 2.2: Select Template

```
┌──────────────────────────────────────────────────┐
│ Create New Event                 [Step 1 of 3]   │
├──────────────────────────────────────────────────┤
│ Select Event Template                            │
│                                                  │
│ ⦿ Brisbane Trail Marathon                        │
│   6 checkpoints • Enoggera Reservoir             │
│   147.125 MHz + offset                           │
│                                                  │
│ ○ Mt Glorious Mountain Trails                    │
│   4 checkpoints • Maiala Picnic Area             │
│   147.175 MHz + offset                           │
│                                                  │
│ ○ Lake Manchester Trail                          │
│   3 checkpoints • Lake Manchester Reserve        │
│   147.500 MHz Simplex                            │
│                                                  │
│ ○ Pinnacles Classic                              │
│   1 checkpoint • Brisbane Forest Park            │
│   147.500 MHz Simplex                            │
│                                                  │
│ ○ Create without template (advanced)             │
│                                                  │
│         [Cancel]        [Next: Details →]        │
└──────────────────────────────────────────────────┘
```

### Step 2.3: Event Details

```
┌──────────────────────────────────────────────────┐
│ Create New Event                 [Step 2 of 3]   │
├──────────────────────────────────────────────────┤
│ Event Details                                    │
│                                                  │
│ Event Name: *                                    │
│ [Brisbane Trail Marathon 2025___]                │
│                                                  │
│ Event Date: *                                    │
│ [27] / [April ▾] / [2025]                        │
│                                                  │
│ Event Start Time: *                              │
│ [06] : [00] [AM ▾]                               │
│                                                  │
│ Setup / Base Operational Time:                   │
│ [05] : [30] [AM ▾]                               │
│                                                  │
│ Expected Finish Time:                            │
│ [14] : [00] [PM ▾]                               │
│                                                  │
│ Notes:                                           │
│ [Gate pin: 5198__________________]               │
│ [____________________________________]           │
│                                                  │
│ ☑ Review and modify checkpoint details           │
│                                                  │
│    [← Back]  [Cancel]  [Next: Review →]          │
└──────────────────────────────────────────────────┘
```

**Required:** Event name, date, start time  
**Optional:** Setup time, finish time, notes, checkpoint review

### Step 2.4: Review Template Data

If "Review checkpoint details" is checked:

```
┌──────────────────────────────────────────────────┐
│ Create New Event                 [Step 3 of 3]   │
├──────────────────────────────────────────────────┤
│ Review Checkpoints                               │
│                                                  │
│ ℹ️ Checkpoint details copied from template.      │
│ You can modify GPS coordinates, operators        │
│ needed, or directions for this specific event.   │
│                                                  │
│ ✓ Checkpoint 1 - Centre Road               [✎]  │
│   GPS: -27.433314, 152.89037 • 3 operators       │
│                                                  │
│ ✓ Checkpoint 1A - Hell Hole                 [✎]  │
│   GPS: -27.44370, 152.86403 • 2 operators        │
│                                                  │
│ ✓ Checkpoint 2 - Mt Nebo                    [✎]  │
│   GPS: -27.40100, 152.80920 • 3 operators        │
│                                                  │
│ [+ Add Checkpoint] [− Remove Checkpoint]         │
│                                                  │
│ ✓ Base Station - Enoggera Reservoir         [✎]  │
│   GPS: -27.4450, 152.9500 • VK4WIP               │
│   147.125 MHz + offset                           │
│                                                  │
│    [← Back]  [Cancel]  [Create Event]            │
└──────────────────────────────────────────────────┘
```

Click **[✎]** to edit individual checkpoints inline

### Step 2.5: Event Created

```
┌──────────────────────────────────────────────────┐
│ ✅ Event Created Successfully                    │
├──────────────────────────────────────────────────┤
│                                                  │
│ Brisbane Trail Marathon 2025                     │
│ April 27, 2025 at 06:00                          │
│                                                  │
│ Status: 🔴 DRAFT                                 │
│ • 0 / 18 operators assigned                      │
│ • 6 checkpoints configured                       │
│ • Base station: 0 operators                      │
│                                                  │
│ Next step: Assign operators to checkpoints       │
│                                                  │
│   [Assign Operators Now]  [Do This Later]        │
└──────────────────────────────────────────────────┘
```

---

## 3. Assigning Operators to Checkpoints

### Step 3.1: Open Assignment View

From event details, click **"Assign Operators"** button

### Step 3.2: Assignment Interface

```
┌───────────────────────────────────────────────────────────────┐
│ Brisbane Trail Marathon 2025 - Operator Assignment            │
│ April 27, 2025                                   [Save]        │
├───────────────────────────────────────────────────────────────┤
│                                                                │
│ Available Operators (15)          [Search: ___________]        │
│ ┌─────────────────────────────────────────────────────────┐  │
│ │ 👤 VK4ACF - Rod Smith          [Drag to assign]          │  │
│ │ 👤 VK4BRW - Brandon Jones      [Drag to assign]          │  │
│ │ 👤 VK4SQL - Stephen Lewis      [Drag to assign]          │  │
│ │ 👤 VK4GJW - Greg Wilson        [Drag to assign]          │  │
│ │ 👤 VK4SIR - Peter Davis        [Drag to assign]          │  │
│ │ 👤 VK4PMC - Paul McDonald      [Drag to assign]          │  │
│ │ ... 9 more operators                                     │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                                │
├───────────────────────────────────────────────────────────────┤
│ Base Station - Enoggera Reservoir                             │
│ ┌──────────────────────────────[ Drop Zone ]──────────────┐  │
│ │ 👤 VK4PMC - Paul McDonald                    [×]          │  │
│ │ 👤 VK4GJW - Greg Wilson                      [×]          │  │
│ │                                                           │  │
│ │ ✅ 2 operators assigned                                   │  │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                │
├───────────────────────────────────────────────────────────────┤
│ Checkpoint 1 - Centre Road (-27.433314, 152.89037)           │
│ Distance: 5km • Required: 3 operators                         │
│ ┌──────────────────────────────[ Drop Zone ]──────────────┐  │
│ │ 👤 VK4ACF - Rod Smith (Primary)              [×]          │  │
│ │ 👤 VK4BRW - Brandon Jones                    [×]          │  │
│ │ 👤 VK4SQL - Stephen Lewis                    [×]          │  │
│ │                                                           │  │
│ │ ✅ 3 / 3 operators assigned                               │  │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                │
├───────────────────────────────────────────────────────────────┤
│ Checkpoint 1A - Hell Hole (-27.44370, 152.86403)             │
│ Distance: 9.6km • Required: 2 operators                       │
│ ┌──────────────────────────────[ Drop Zone ]──────────────┐  │
│ │                                                           │  │
│ │           Drag operators here to assign                  │  │
│ │                                                           │  │
│ │ ⚠️ 0 / 2 operators assigned                               │  │
│ └───────────────────────────────────────────────────────────┘ │
│                                                                │
└───────────────────────────────────────────────────────────────┘
```

### Step 3.3: Drag & Drop Assignment

**To Assign:**
1. Click and drag operator card from "Available Operators"
2. Drop into checkpoint's drop zone
3. Operator moves to checkpoint, removed from available list

**Visual Feedback:**
- 🟢 Green border when dragging over valid drop zone
- 🔴 Red border if operator already assigned elsewhere
- ✅ Green checkmark when checkpoint fully staffed
- ⚠️ Yellow warning when checkpoint understaffed

**Alternative to Drag-Drop:**
1. Click **"[Assign]"** button on operator card
2. Dropdown menu appears with checkpoints
3. Select checkpoint from menu
4. Operator assigned instantly

### Step 3.4: Designating Primary Operator

Right-click on assigned operator → "Mark as Primary"

Or click **⭐** icon next to operator name

**Primary operator** appears first in PDF and marked with "(Primary)" label

### Step 3.5: Removing Assignment

Click **[×]** button next to operator name

Operator returns to "Available Operators" pool

### Step 3.6: Save Assignments

Click **"Save"** button in top right

**Status Update:**
- Event status changes: 🔴 DRAFT → 🟡 PLANNING (partial) or 🟢 READY (complete)
- Assignments saved to IndexedDB
- Dashboard updated with current counts

---

## 4. Quick Assignment Tools

### Bulk Assignment Mode

Click **"Bulk Assign"** button

```
┌──────────────────────────────────────────────────┐
│ Bulk Assignment Helper                           │
├──────────────────────────────────────────────────┤
│                                                  │
│ Select multiple operators:                       │
│ ☑ VK4ACF - Rod Smith                             │
│ ☑ VK4BRW - Brandon Jones                         │
│ ☑ VK4SQL - Stephen Lewis                         │
│ ☐ VK4GJW - Greg Wilson                           │
│ ☐ VK4SIR - Peter Davis                           │
│                                                  │
│ Assign selected operators to:                    │
│ [Checkpoint 1 - Centre Road ▾]                   │
│                                                  │
│         [Cancel]        [Assign 3]               │
└──────────────────────────────────────────────────┘
```

### Auto-Suggest Feature

System suggests operators based on:
- Previous event assignments (same checkpoint)
- Proximity to checkpoint (if home GPS available)
- Role preference (coordinator vs operator)
- Availability tracking (future feature)

**Suggestion UI:**
```
💡 Suggestions for Checkpoint 1:
• VK4ACF - Rod (Assigned here in last 3 events)
• VK4BRW - Brandon (Lives nearby)
```

Click operator name to quick-assign

### Copy Assignments from Previous Event

```
┌──────────────────────────────────────────────────┐
│ Copy Assignments                                 │
├──────────────────────────────────────────────────┤
│                                                  │
│ Copy operator assignments from:                  │
│                                                  │
│ ⦿ Brisbane Trail Marathon 2024 (Apr 28, 2024)   │
│   18 / 18 operators assigned                     │
│                                                  │
│ ○ Brisbane Trail Test Run (Mar 15, 2025)         │
│   15 / 18 operators assigned                     │
│                                                  │
│ Options:                                         │
│ ☑ Only copy still-available operators            │
│ ☐ Notify if operators unavailable                │
│                                                  │
│         [Cancel]        [Copy Assignments]       │
└──────────────────────────────────────────────────┘
```

---

## 5. Managing Event Lifecycle

### Event Status Progression

```
🔴 DRAFT
   ↓ (some assignments made)
🟡 PLANNING
   ↓ (all positions filled)
🟢 READY
   ↓ (event day - manual change)
🟣 ACTIVE
   ↓ (event completed - manual change)
🔵 COMPLETED
```

### Changing Event Status

From event details page:

```
Current Status: 🟢 READY

[Change Status ▾]
  • Mark as Active (event underway)
  • Mark as Completed (event finished)
  • Mark as Cancelled
  • Reset to Planning
```

### Event Checklist

```
┌──────────────────────────────────────────────────┐
│ Event Readiness Checklist                        │
├──────────────────────────────────────────────────┤
│ ✅ Base station: 2 / 2 operators assigned        │
│ ✅ Checkpoint 1: 3 / 3 operators assigned        │
│ ✅ Checkpoint 1A: 2 / 2 operators assigned       │
│ ✅ Checkpoint 2: 3 / 3 operators assigned        │
│ ✅ Checkpoint 3: 3 / 3 operators assigned        │
│ ✅ Checkpoint 4: 3 / 3 operators assigned        │
│ ✅ Checkpoint 5: 2 / 2 operators assigned        │
│                                                  │
│ ✅ All checkpoints fully staffed (18 total)      │
│ ✅ Event date set: April 27, 2025                │
│ ⚠️ PDF not yet generated                         │
│ ⚠️ Contacts not yet exported                     │
│                                                  │
│ Ready to generate documents!                     │
│ [Generate PDF & Export Contacts]                 │
└──────────────────────────────────────────────────┘
```

---

## 6. Editing Event Details

### Step 6.1: Open Event Editor

From event details, click **"Edit Event"** button

### Step 6.2: Editable Fields

```
┌──────────────────────────────────────────────────┐
│ Edit Event                                       │
├──────────────────────────────────────────────────┤
│ Event Name:                                      │
│ [Brisbane Trail Marathon 2025___]                │
│                                                  │
│ Event Date:                                      │
│ [27] / [April ▾] / [2025]                        │
│                                                  │
│ Start Time:                                      │
│ [06] : [00] [AM ▾]                               │
│                                                  │
│ Setup Time:                                      │
│ [05] : [30] [AM ▾]                               │
│                                                  │
│ Notes:                                           │
│ [Gate pin: 5198__________________]               │
│                                                  │
│ Advanced:                                        │
│ [Modify Checkpoints]                             │
│ [Change Template]                                │
│                                                  │
│         [Cancel]        [Save Changes]           │
└──────────────────────────────────────────────────┘
```

**Warning when modifying checkpoints:**
```
⚠️ Changing checkpoints may affect operator assignments.
Operators will remain assigned but may need review.
```

---

## 7. Cloning Events

### Step 7.1: Clone Existing Event

From event details, click **"Clone Event"**

### Step 7.2: Clone Options

```
┌──────────────────────────────────────────────────┐
│ Clone Event                                      │
├──────────────────────────────────────────────────┤
│ Creating new event from:                         │
│ "Brisbane Trail Marathon 2024"                   │
│                                                  │
│ New Event Name:                                  │
│ [Brisbane Trail Marathon 2025___]                │
│                                                  │
│ New Event Date:                                  │
│ [27] / [April ▾] / [2025]                        │
│                                                  │
│ Clone Options:                                   │
│ ☑ Copy checkpoint configurations                 │
│ ☑ Copy operator assignments                      │
│ ☑ Copy notes and procedures                      │
│ ☐ Copy as template (save for future reuse)       │
│                                                  │
│         [Cancel]        [Create Clone]           │
└──────────────────────────────────────────────────┘
```

**Result:** New event created with all settings duplicated

---

## 8. Common Workflows

### Workflow A: Creating & Staffing New Event

```
1. Click "Create New Event"
   ↓
2. Select template (e.g., Brisbane Trail Marathon)
   ↓
3. Set event date (April 27, 2025) and times
   ↓
4. Click "Create Event"
   ↓
5. Click "Assign Operators Now"
   ↓
6. Assign 2 operators to base station
   ↓
7. Drag operators to each checkpoint
   ↓
8. Mark primary operators
   ↓
9. Click "Save" - status changes to READY
   ↓
10. Generate PDF and export contacts
```

**Time Required:** 10-15 minutes

### Workflow B: Copying Previous Event

```
1. Find last year's event
   ↓
2. Click "Clone Event"
   ↓
3. Update date to this year
   ↓
4. Review and adjust operator assignments
   ↓
5. Generate PDF
```

**Time Required:** 5 minutes

### Workflow C: Emergency Operator Substitution

```
1. Open event in Planning/Ready status
   ↓
2. Find checkpoint with unavailable operator
   ↓
3. Click [×] to remove operator
   ↓
4. Drag replacement from Available pool
   ↓
5. Click "Save"
   ↓
6. Re-generate PDF with updated assignments
```

**Time Required:** 2 minutes

---

## 9. Tips & Best Practices

### Assignment Strategy
- 🎯 Assign base operators first (most critical)
- 🎯 Fill checkpoints by distance (closest first)
- 🎯 Balance experience levels across checkpoints
- 🎯 Consider operator proximity to checkpoints

### Communication
- 📞 Confirm availability before assigning
- 📞 Send draft assignments for review
- 📞 Have backup operators identified
- 📞 Update operators if assignments change

### Event Planning Timeline
- **4 weeks before:** Create event, preliminary assignments
- **2 weeks before:** Confirm all operators, finalize assignments
- **1 week before:** Generate and distribute PDF
- **Day before:** Final confirmation with all operators
- **Event day:** Monitor check-ins, track attendance

---

## 10. Related User Flows

- **[Templates](userflow-templates.md)** - Creating event templates
- **[Volunteers](userflow-volunteers.md)** - Managing operator pool
- **[Export & PDF](userflow-export.md)** - Generating operational guides

---

**Navigation:** [← Templates](userflow-templates.md) | [Next: Export & PDF →](userflow-export.md)
