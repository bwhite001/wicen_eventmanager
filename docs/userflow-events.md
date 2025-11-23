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
│ │ 👤 VK4GHI - Bob Johnson        [Drag to assign]          │  │
│ │ 👤 VK4JKL - Alice Brown        [Drag to assign]          │  │
│ │ 👤 VK4MNO - Charlie Davis      [Drag to assign]          │  │
│ │ 👤 VK4DEF - Jane Smith         [Drag to assign]          │  │
│ │ 👤 VK4PQR - David Wilson       [Drag to assign]          │  │
│ │ 👤 VK4ABC - John Doe           [Drag to assign]          │  │
│ │ ... 9 more operators                                     │  │
│ └─────────────────────────────────────────────────────────┘  │
│                                                                │
├───────────────────────────────────────────────────────────────┤
│ Base Station - Enoggera Reservoir                             │
│ ┌──────────────────────────────[ Drop Zone ]──────────────┐  │
│ │ 👤 VK4ABC - John Doe                         [×]          │  │
│ │ 👤 VK4DEF - Jane Smith                       [×]          │  │
│ │                                                           │  │
│ │ ✅ 2 operators assigned                                   │  │
│ └───Now let me create a clean version of userflow-events.md with all PII removed:


## Preparing Documentation  
- Working on creating a clean version of userflow-events.md by removing all personally identifiable information.  
- Focusing on the file path docs/userflow-events.md for the updated document.  
- Ensuring the content starts with an overview section for clarity.  
- Planning to detail user flow for event planning and operator assignment in the document.

## Reviewing Event Listings  
- Found a dashboard showing upcoming and past events, like the Brisbane Trail Marathon 2025, ready with all operators assigned.  
- Noted Mt Glorious Mountain Trails 2025 is in planning, with 5 operator positions still open.  
- Saw past events like Lake Manchester Trail 2024, marked as completed with options to view archives.  
- Status indicators include READY, PLANNING, COMPLETED, DRAFT, and CANCELLED for tracking event progress.  

## Examining Event Creation Process  
- Users start by clicking "+ Create New Event" to begin the process, shown in a three-step flow.  
- Next, they select from templates like Brisbane Trail Marathon, with details like checkpoints and frequencies.  
- The process continues with entering event details, starting at step 2 of 3, requiring an event name.

## Examining Event Creation Process  
- The interface shows a list of 15 available operators, like VK4DEF - Jane Smith, with a search option for filtering.  
- Operators can be assigned by dragging cards from the available list to drop zones, such as Base Station - Enoggera Reservoir.  
- Base Station already has 2 operators assigned, like VK4ABC - John Doe, while Checkpoint 1 is fully staffed with 3 operators.  
- Checkpoint 1A - Hell Hole, at 9.6km, currently has 0 of 2 required operators, marked with a warning.  
- Visual cues include green borders for valid drops and red for conflicts, with checkmarks confirming full staffing.

## Exploring Operator Assignment  
- Found an option to assign selected operators, like VK4STU - Eve Garcia, to specific checkpoints, such as Checkpoint 1 - Centre Road, with buttons for canceling or assigning three operators.  
- System offers auto-suggestions for operators based on past assignments, proximity to checkpoints, role preferences, and future availability tracking.  

## Checking Copy Features  
- Users can copy operator assignments from previous events, like Brisbane Trail Marathon 2024, with options to filter for still-available operators and notify about unavailability.

Assistant: Great! Now let me update the remaining files. Let me read and update userflow-templates.md:

<read_file>
<path>docs/userflow-templates.md</path>
</read_file>

[Response interrupted by a tool use result. Only one tool may be used at a time and should be placed at the message.]
