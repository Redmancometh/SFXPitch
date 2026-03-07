export const navItems = [
  { to: '/pitch', label: 'Pitch' },
  { to: '/overview', label: 'Overview' },
  { to: '/modules', label: 'Modules' },
  { to: '/milestones', label: 'Milestones' },
  { to: '/gantt', label: 'Schedule' },
  { to: '/release-gates', label: 'Readiness' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/pitch-pack', label: 'Summary' }
]

export const overviewStats = [
  { label: 'Core Build Window', value: '12 Weeks' },
  { label: 'Full Release Window', value: '6 Months' },
  { label: 'Core Workflows', value: '4' },
  { label: 'Asset Traceability Goal', value: '95%' }
]

export const overviewPillars = [
  {
    id: 'OP1',
    title: 'Modules',
    summary: 'See the major system modules, what each one does, and the stack behind each one.',
    to: '/modules',
    accent: '#0088cb'
  },
  {
    id: 'OP2',
    title: 'Milestones',
    summary: 'See the build broken into concrete milestones, systems, and deliverables.',
    to: '/milestones',
    accent: '#ed1c24'
  },
  {
    id: 'OP3',
    title: 'Schedule',
    summary: 'Track when each major deliverable lands across the first 12 weeks and the path into release.',
    to: '/gantt',
    accent: '#ffcb05'
  },
  {
    id: 'OP4',
    title: 'Readiness',
    summary: 'See what has to be done before each milestone is considered complete.',
    to: '/release-gates',
    accent: '#a5a9a6'
  },
  {
    id: 'OP5',
    title: 'Architecture',
    summary: 'Inspect the system architecture, runtime flow, and major design decisions.',
    to: '/architecture',
    accent: '#879da9'
  },
  {
    id: 'OP6',
    title: 'Summary',
    summary: 'Read the short version: what HLDA is, how PSG would build it, the release path, and the key risks.',
    to: '/pitch-pack',
    accent: '#bfccd4'
  }
]

export const executivePitchSlides = [
  {
    id: 'roadmap',
    kind: 'roadmap',
    step: '00',
    kicker: 'Agenda',
    title: 'What We Will Cover',
    summary: 'A quick look at how this pitch is structured before we begin.',
    waypoints: [
      { label: 'Who We Are', detail: 'PSG credentials and track record' },
      { label: 'The HLDA Platform', detail: 'What we are building and the release window' },
      { label: 'The Hard Problems', detail: 'Why HLDA is harder than a feature list' },
      { label: 'Our Build', detail: 'How we keep the system coherent from day one' },
      { label: 'A Real Scenario', detail: 'One transfer followed from armory to leadership brief' },
      { label: 'Executive Reporting', detail: 'What leadership actually sees' },
      { label: 'Timeline and Control', detail: 'The path from week 12 to first market release' },
      { label: 'The Decision', detail: 'The ask and the next steps' }
    ]
  },
  {
    id: 'who-we-are',
    kind: 'hero',
    step: '01',
    kicker: 'Precision Software Group',
    title: 'Who Are We?',
    headline: 'A small software team with real production history in secure, high-stakes systems.',
    summary:
      'PSG is a small firm with direct accountability. The same people shaping HLDA would build it, support it, and stay close to it as it moves from concept into release.',
    stats: [
      { label: 'Labrat Production', value: '~5 Years, Zero Breaches' },
      { label: 'Gaming Scale', value: '20M+ Players, Live Transactions' },
      { label: 'Compliance Record', value: 'HIPAA + ISO 27001' },
      { label: 'Delivery Model', value: 'Same People Design, Build, Support' }
    ],
    plateLabel: 'Track Record',
    plateTitle: 'PSG',
    lanes: [
      {
        title: 'Labrat',
        detail:
          'Built from scratch as an electronic healthcare repository for Medical Management Professionals. Roughly five years in production with no breach and no major data-loss event. HIPAA and ISO 27001 compliant.'
      },
      {
        title: 'Security Discipline',
        detail:
          'Deep understanding of the CIA triad: Confidentiality, Integrity, and Availability. The same discipline that protected patient records would protect weapon custody records.'
      },
      {
        title: 'Liveops Experience',
        detail:
          'Production support for gaming platforms serving more than 20 million players and the records behind their purchases, redemptions, bans, currencies, and stats.'
      },
      {
        title: 'Delivery Style',
        detail:
          'The same people design, plan, create, and support it. There is no handoff to a separate implementation team and no context loss between phases.'
      },
      {
        title: 'This Pitch',
        detail:
          'This interactive site was built by PSG as a working demonstration of how we build: clear structure, accessible navigation, and live content instead of a static document.'
      }
    ],
    primaryAction: { label: 'Open Summary', to: '/pitch-pack' },
    secondaryAction: { label: 'Open Interactive Site', to: '/overview' }
  },
  {
    id: 'hero',
    kind: 'hero',
    step: '02',
    kicker: 'HLDA Platform',
    title: 'HLDA Platform',
    headline: 'Turning the HILDA vision into a production system SFX Tactical can sell.',
    summary:
      'HILDA brings intelligence from and through the weapon. Our build makes that intelligence reliable, secure, and auditable. HLDA serves at least three markets with one platform: military operators tracking team welfare and weapon status in the field, law enforcement agencies managing armory accountability and tamper response, and manufacturers needing chain-of-custody visibility from production floor to receiving dock. The 12-week core build delivers the shared foundation all of them depend on, with first market release following in six months.',
    stats: [
      { label: 'Core Build Window', value: '12 Weeks' },
      { label: 'Full Release Window', value: '6 Months' },
      { label: 'Market Segments', value: 'DoD + Law Enforcement + Manufacturing' }
    ],
    plateLabel: 'Operational Picture',
    plateTitle: 'HLDA',
    primaryAction: { label: 'Open Interactive Site', to: '/overview' },
    secondaryAction: { label: 'View Architecture', to: '/architecture' }
  },
  {
    id: 'problem',
    kind: 'problem',
    step: '03',
    kicker: 'Challenges',
    title: 'HLDA has to solve more than one obvious problem at once.',
    summary:
      'A weapon leaves the armory, an officer goes off-grid, a shipment crosses state lines with no update for six hours, and leadership needs answers now. HLDA has to keep all of those threads connected in real time, or the gaps become incidents, liability, and lost trust.',
    cards: [
      {
        title: 'Identity Across Surfaces',
        text: 'An armory sergeant, a patrol officer in the field, and a watch commander all need access to the same platform, but each must see only what their role requires. If role boundaries are wrong, sensitive location data leaks or critical alerts go to the wrong person.'
      },
      {
        title: 'Device Onboarding',
        text: 'Each HLDA safeguard \u2014 a sensor-equipped lock that attaches to a firearm and transmits location, lock state, orientation, temperature, and shock data \u2014 has to be discovered, paired, registered, and associated with a specific weapon and officer cleanly, including Bluetooth and WiFi setup.'
      },
      {
        title: 'Location And Movement',
        text: 'Real-time tracking, map views, location history, and geofencing all have to stay current without losing continuity when connectivity changes.'
      },
      {
        title: 'Secure Access Actions',
        text: 'Check-in, check-out, lock, and unlock actions all need identity verification, audit trails, and clear failure handling when the system or device path is degraded.'
      },
      {
        title: 'Alert Handling',
        text: 'When a safeguard detects an unauthorized unlock during transport, the alert has to reach the armory sergeant and watch commander within seconds. If no one acknowledges within five minutes, it escalates. If any link in that chain breaks, leadership finds out from a phone call instead of from the system.'
      },
      {
        title: 'Reporting Burden',
        text: 'Without a unified record, a watch commander briefing the sheriff on a transport incident has to pull the paper checkout log, cross-reference vehicle GPS, call the armory sergeant for the timeline, and assemble the sequence by hand. That takes hours. With HLDA, it is one click on a transfer record that already has every event in order.'
      }
    ]
  },
  {
    id: 'challenge-depth',
    kind: 'problem',
    step: '04',
    kicker: 'Challenge Depth',
    title: 'The hard part is keeping all of that coherent under stress.',
    summary:
      'The real difficulty is in what happens when the system is stressed: a transport vehicle goes off-route at midnight, an officer fails to return a weapon at shift change, connectivity drops during a rural transport. Offline behavior, fallback routing, event history, notification delivery, and one shared picture across web, mobile, and device flows are engineering problems that have to be solved in the design, not discovered in the field.',
    cards: [
      {
        title: 'Offline + Sync',
        text: 'Mobile clients have to continue capturing critical actions and data offline, then safely synchronize later without corrupting the record.'
      },
      {
        title: 'Fallback Connectivity',
        text: 'When direct cloud paths fail, data may need to bridge through Bluetooth or WiFi and then move back into the main platform when connectivity returns.'
      },
      {
        title: 'Event History',
        text: "Every event in a weapon's lifecycle \u2014 checkout, transport, unlock attempt, temperature alert, return, maintenance flag \u2014 must be searchable by date, by officer, by weapon serial, or by incident type. If internal affairs asks what happened to a specific rifle on a specific date, the answer has to come in under a minute, not from someone's memory."
      },
      {
        title: 'Notification Routing',
        text: 'Alerts and notifications have to reach the right people across web, mobile, push, and messaging channels without losing delivery accountability.'
      },
      {
        title: 'One Shared Picture',
        text: 'Dashboard views, maps, logs, alerts, and reports all need to point back to the same live state instead of becoming separate truths.'
      },
      {
        title: 'Release Complexity',
        text: 'A first release has to cover enough of these seams to be real, while still staying coherent enough that it does not collapse into rework.'
      }
    ]
  },
  {
    id: 'platform',
    kind: 'platform',
    step: '05',
    kicker: 'Our HLDA Build',
    title: 'HLDA is one system, not a collection of features that happen to share a login screen.',
    summary:
      'The difference is architectural, not cosmetic. Our build keeps device intake, workflows, reporting, and release controls on one shared foundation so the system stays explainable and the data stays trustworthy. When you take apart the pieces, you get separate tools. When you keep them together, you get an operational platform.',
    cards: [
      {
        title: 'One Foundation',
        text: 'Checkout records, transport tracking, alerts, and reports all run on one system. There is no scenario where the alert log says one thing and the transport log says another.'
      },
      {
        title: 'Single Source Record',
        text: "When internal affairs, the county attorney, or a journalist asks what happened with a specific weapon on a specific date, every piece of the answer comes from one record \u2014 not from three departments' separate logbooks that may or may not agree."
      },
      {
        title: 'Reliability Built In',
        text: 'Critical paths, health visibility, and safe rollback are designed in early instead of getting bolted on when the system starts to wobble under real use.'
      },
      {
        title: 'Clean Release Path',
        text: 'The system is laid out cleanly enough that phase one can move into first release without tearing up the core of the build.'
      },
      {
        title: 'Prescription and Prediction Ready',
        text: 'The shared data foundation is designed so that as HILDA aggregates shot count, maintenance, location, health, and environmental data, the platform can move from monitoring into prescription and prediction. Phase one builds the data spine. What follows is the intelligence layer the vision demands.'
      }
    ]
  },
  {
    id: 'operational-picture',
    kind: 'workflow',
    step: '06',
    kicker: 'One Operational Picture',
    title: 'Field, command, and leadership stay on the same live picture.',
    summary:
      'Our version of HLDA keeps device intake, workflows, and leadership visibility tied to one operational picture, so the organization is not fighting different versions of the truth.',
    cards: [
      {
        title: 'Field Inputs',
        text: "Safeguard sensors on weapons, officers' mobile devices, GPS trackers on transport vehicles, and shipment feeds from logistics partners all flow into one platform instead of living in separate systems that never talk to each other."
      },
      {
        title: 'Shared Live Record',
        text: 'Signals are validated and reconciled into one current record for asset state, cargo movement, incidents, and mission context. A dashboard showing 47 weapons deployed across 12 patrol units, 3 active transports, and 1 open alert awaiting acknowledgement.'
      },
      {
        title: 'Command View',
        text: 'A watch commander sees which weapons are checked out, which transports are in progress, and which alerts are unresolved \u2014 on one screen, updated in real time. No phone calls. No pulling up a second system. No waiting for someone to compile a report.'
      },
      {
        title: 'Leadership View',
        text: 'The sheriff or division chief sees aggregate status: total weapons deployed, active transports, open incidents, and resolution rates. When they need to drill into a specific incident, the full timeline is one click away.'
      }
    ]
  },
  {
    id: 'asset-journey',
    kind: 'workflow',
    step: '07',
    kicker: 'Asset Journey',
    title: 'One transfer can be followed end to end without losing the story.',
    summary:
      'Deputy Reyes checks out four patrol rifles from the county armory at 0600 for a regional training exercise 40 miles away. During transport, one safeguard detects an unauthorized unlock attempt at a gas station 12 miles off the approved route. The system flags the event, alerts the armory sergeant and watch commander, and preserves the full chain in one auditable record ready for command review before the vehicle reaches its destination.',
    scenarioLabel: 'Scenario',
    scenarioName: 'Patrol Rifle Transport \u2014 Training Exercise',
    scenarioMeta: [
      '4 rifles checked out, 0600',
      'Transport to training site, 40 mi.',
      'Unauthorized unlock at off-route stop',
      'Watch commander briefed from live record'
    ],
    cards: [
      {
        title: 'Checkout',
        text: 'Deputy Reyes badges in at the county armory at 0615. She checks out four Colt M4 patrol rifles for a regional training exercise at the Millford Range. HLDA logs her identity, badge number, each weapon\u2019s serial number and safeguard ID, the lock state (secured), and the approved transport route. Checkout is timestamped and countersigned digitally by Armory Sergeant Delgado.'
      },
      {
        title: 'Transit',
        text: 'As Deputy Reyes drives south on Route 9, HLDA receives GPS updates from each safeguard every 30 seconds. The system confirms the vehicle is on the pre-approved route. Orientation data shows all four weapons remain horizontal and secured, ammunition count is unchanged, and no discharge events have been logged. Every position update is part of the same transfer record that started at checkout.'
      },
      {
        title: 'Unlock Alert',
        text: 'At 0658, Safeguard SG-2247 on rifle serial 4471-M4 detects a physical unlock attempt at a Fuel Mart on County Road 6 \u2014 three miles off the approved route. No authorized PIN was entered. HLDA pushes a priority alert to Sergeant Delgado and Watch Commander Torres. Delgado acknowledges at 0659, radios Reyes. She confirms a bystander reached into the truck bed. Delgado logs the resolution. The entire incident is part of the same transfer record.'
      },
      {
        title: 'Brief',
        text: 'When Watch Commander Torres opens HLDA at 0715, the complete timeline is there: checkout at 0615, clean transit, the unlock alert at 0658, acknowledgement at 0659, resolution at 0703, Reyes back on route by 0705. No phone calls, no logbook, no written summary needed. If the county sheriff asks about this incident next week, the same record is still there \u2014 unedited, timestamped, complete.'
      }
    ]
  },
  {
    id: 'armorer-journey',
    kind: 'workflow',
    step: '08',
    kicker: 'Armorer Path',
    title: 'The armorer catches a failing part before it reaches the field.',
    summary:
      'Sergeant Delgado opens the armory at 0500 to prep weapons for a dawn deployment. HLDA flags that rifle 4471-M4 has crossed a maintenance threshold overnight. The armorer confirms the issue, swaps the rifle out of the deployment roster, logs the replacement, and the squad leaves on time with a clean loadout \u2014 all captured in the system before anyone reaches the field.',
    scenarioLabel: 'Scenario',
    scenarioName: 'Pre-Deployment Maintenance Catch',
    scenarioMeta: [
      'Armory prep, 0500',
      'Maintenance threshold flagged',
      'Rifle swapped before deployment',
      'Clean loadout confirmed'
    ],
    cards: [
      {
        title: 'Morning Prep',
        text: "Sergeant Delgado opens the armory at 0500 ahead of Alpha Squad's dawn deployment. He pulls up the HLDA armory dashboard to review the 12 rifles assigned to the deployment roster. HLDA has been continuously ingesting telemetry from each safeguard overnight \u2014 shot count, piston wear estimates, shock events, temperature, and last maintenance date."
      },
      {
        title: 'Threshold Alert',
        text: "HLDA flags rifle 4471-M4 with an amber maintenance alert: the piston wear heuristic has crossed 60% based on cumulative shot count and two shock events logged during last week's range qualification. The useful-life estimate shows the rifle is approaching the point where reliability degrades. The alert includes the underlying telemetry \u2014 round count, shock severity, last cleaning date \u2014 so Delgado can see exactly why the flag was raised."
      },
      {
        title: 'Swap and Log',
        text: "Delgado pulls 4471-M4 from the deployment roster and substitutes rifle 4488-M4, which shows a clean maintenance profile. He logs the swap in HLDA: the reason (maintenance threshold), the replacement weapon, and the updated roster. The original rifle is flagged for armory maintenance. Both actions are timestamped and tied to Delgado's credentials. The squad's loadout is now clean."
      },
      {
        title: 'Deployment Confidence',
        text: 'When Alpha Squad arrives at 0545, their loadout is confirmed and every rifle in the kit has a green maintenance status. The squad leader sees the updated roster on his mobile device. If leadership later asks why 4471-M4 was pulled, the answer is in the system: the telemetry, the threshold, the swap, and the armorer who made the call \u2014 all in one record, no paperwork required.'
      }
    ]
  },
  {
    id: 'squad-status-journey',
    kind: 'workflow',
    step: '09',
    kicker: 'Squad Status Check',
    title: "A team leader checks his squad's status without leaving the command post.",
    summary:
      'Staff Sergeant Coburn is running overwatch for a three-squad field exercise spread across 15 miles of terrain. One squad has been out of radio contact for 20 minutes. Instead of dispatching a runner or waiting for a scheduled check-in, Coburn opens HLDA on the command post tablet and gets a complete status picture of every operator and weapon in the field \u2014 in real time.',
    scenarioLabel: 'Scenario',
    scenarioName: 'Field Exercise \u2014 Multi-Squad Overwatch',
    scenarioMeta: [
      '3 squads across 15 mi.',
      'Bravo Squad out of radio contact',
      'Weapon and operator status pulled live',
      'Situation resolved from command post'
    ],
    cards: [
      {
        title: 'Overwatch',
        text: 'Staff Sergeant Coburn is coordinating a three-squad field exercise from the command post. Alpha and Charlie Squads are checking in on schedule. Bravo Squad, positioned in a valley draw 8 miles east, has missed their 0900 radio check. Coburn opens HLDA on his tablet. His first concern is the welfare of his team.'
      },
      {
        title: 'Live Status',
        text: "HLDA shows all six of Bravo Squad's weapons reporting GPS, orientation, and safeguard status via satellite relay. Coburn can see each operator's last known position, weapon lock state, shot count since last check-in (zero rounds fired), and the squad's movement track over the last hour. The squad is stationary at their assigned observation point. No shock events, no temperature anomalies, no discharge alerts, no unlock attempts."
      },
      {
        title: 'Context',
        text: "Coburn taps the environmental overlay. HLDA pulls weather and elevation data for Bravo's position: they are at 4,200 feet in a narrow draw where radio propagation is poor. The context resolver confirms cellular connectivity in that area is intermittent. The safeguards are transmitting via store-and-forward through one operator's mobile device that has a satellite uplink. The radio silence is a terrain issue, not an emergency. Coburn also checks nearest aid and supply points \u2014 the system shows distance and availability in case the situation changes."
      },
      {
        title: 'Decision',
        text: 'Coburn logs the assessment in HLDA: Bravo Squad is at their assigned position, all weapons accounted for, radio silence attributed to terrain. He marks the missed check-in as resolved. When the exercise AAR is compiled, the incident, the data Coburn reviewed, and his resolution are already in the record. No one has to reconstruct the sequence from memory. The same data that resolved a missed check-in would have triggered an immediate escalation if a discharge or shock event had appeared instead.'
      }
    ]
  },
  {
    id: 'executive-reporting',
    kind: 'proof',
    step: '10',
    kicker: 'Executive Reporting',
    title: 'Leadership gets answers without waiting for a manual rebuild of the story.',
    summary:
      'Reporting is not a feature inside the system. It is the surface leadership actually uses. If it cannot answer four questions \u2014 what is happening now, what needs attention, what changed, and what happened when something went wrong \u2014 then everything underneath it was built for the wrong audience.',
    briefMetrics: [
      { label: 'Overdue Returns', value: '2 Flagged' },
      { label: 'Weapons in Transit', value: '14 Tracked' },
      { label: 'Incident Timelines', value: 'Auto-Generated' }
    ],
    briefQuestions: [
      'Which weapons have not been returned to the armory this shift?',
      'Which transport deviated from its approved route or triggered an alert?',
      'If a weapon was accessed during transport, who attempted it, where, and what was the outcome?'
    ],
    cards: [
      {
        title: 'Current Status',
        text: 'One view of asset state, cargo status, incidents, and mission posture without separate brief prep every time leadership asks for an update.'
      },
      {
        title: 'Exceptions',
        text: 'Exceptions are the things that keep a commander up at night. HLDA surfaces them automatically: a weapon not returned by end of shift, an unauthorized unlock during transport, a safeguard temperature spike suggesting fire or vehicle damage, a transport vehicle deviating from its approved route. Each one includes the context needed to act: which weapon, which officer, where, when, and what led up to the event.'
      },
      {
        title: 'Incident Timeline',
        text: 'When something goes wrong, HLDA can show what happened, when it happened, and who acted, without rebuilding the sequence by hand.'
      },
      {
        title: 'After-Action Rollup',
        text: 'Reporting comes directly from system history, which cuts down on briefing prep and lowers the risk of leadership being shown a partial or incorrect picture.'
      }
    ]
  },
  {
    id: 'scope',
    kind: 'timeline',
    step: '11',
    kicker: 'Week 12 To Month 6',
    title: 'Phase one gives our HLDA build a real path into first release.',
    summary:
      'The first 12 weeks put the backbone in place. The months after that are about hardening, widening coverage, and carrying the same system into first market release without a reset. We have identified the top risks \u2014 scope creep before the path is settled, device integration timing, and the risk of the system fragmenting into disconnected tools \u2014 and the milestone plan is structured to surface those early.',
    milestones: [
      {
        title: 'Week 12',
        detail:
          'Core system in place: secure access, live intake, shared record, core workflows, and reporting running on one foundation.'
      },
      {
        title: 'Month 4',
        detail:
          'Hardening and edge handling: degraded connectivity behavior, integration cleanup, and reliability tightening under real usage patterns.'
      },
      {
        title: 'Month 5',
        detail:
          'Broader operational readiness: deeper reporting, final workflow coverage, and release controls tightened for customer use.'
      },
      {
        title: 'Month 6',
        detail:
          'First market release on the same core build, with no need to throw away phase one and start over.'
      }
    ],
    aside: {
      title: 'Why Our Path Works',
      items: [
        'Phase one proves the hardest integration seams first, not last. You will see a weapon tracked end-to-end in the first sprint, not in a slide deck.',
        'The same foundation carries forward into release. There is no second team, no handoff document, no rebuild after the demo.',
        'It avoids the pattern where a strong first impression quietly gives way to a rebuild once the real engineering problems surface.',
        'Each milestone has explicit entry and exit criteria, not just a date on a calendar.'
      ]
    }
  },
  {
    id: 'control',
    kind: 'trust',
    step: '12',
    kicker: 'Security And Control',
    title: 'Control is designed into the system, not layered on after trouble starts.',
    summary:
      'PSG would approach HLDA the same way it handled Labrat: secure access, durable records, auditable changes, and operational controls built in from the start because trust comes from how the system behaves under pressure.',
    outcomes: [
      'Every weapon checkout, unlock attempt, route deviation, and incident resolution is tied to a named officer with a timestamp. No anonymous actions.',
      'Operators can see why a command failed instead of guessing.',
      'The system can be shown live to partners and investors without contaminating the operational record and without improvising safety measures the morning of the presentation.',
      "The architecture supports SFX Tactical's proprietary threat-mitigation capability for misplaced or stolen weapons, integrated at the device command layer."
    ],
    cards: [
      {
        title: 'Access Boundaries',
        text: 'Officers log in with credentials and can only see weapons assigned to their unit. Armory actions like bulk checkout or lock override require a second authorization. No one gets blanket access to the entire system.'
      },
      {
        title: 'Audit Trail',
        text: 'Policy changes, overrides, lock or unlock actions, and workflow mutations are captured instead of disappearing into manual processes.'
      },
      {
        title: 'Release Safety',
        text: 'Sandbox operations, rollback controls, and demo-safe handling are designed into phase one. The system can be shown live to partners and investors without contaminating the operational record and without improvising safety measures the morning of the presentation.'
      },
      {
        title: 'System Visibility',
        text: 'Health, traces, queue visibility, and failure context are built in so the system can be trusted when it is shown live and understood when it misbehaves.'
      }
    ]
  },
  {
    id: 'delivery',
    kind: 'proof',
    step: '13',
    kicker: 'Why PSG \u2014 What SFX Tactical Gets',
    title: 'PSG has already done the kind of work HLDA requires.',
    summary:
      'PSG is a small team, but the work is direct and accountable. The same people designing HLDA are the ones building it, supporting it, and carrying responsibility for whether it stays stable in real use. Here is what that means for SFX Tactical.',
    cards: [
      {
        title: 'Regulated Systems Record',
        text: 'PSG built and supported Labrat for Medical Management Professionals. Across roughly five years there was not a single breach and no major data-loss event. The same discipline that protected patient records would protect weapon custody records.'
      },
      {
        title: 'Scale Experience',
        text: 'PSG currently supports a gaming liveops platform serving more than 20 million players and the records behind their purchases, redemptions, bans, currencies, and stats. That is operational experience at a scale HLDA will grow into.'
      },
      {
        title: 'Always On When It Matters',
        text: 'Transport incidents do not wait for business hours. HLDA is designed to deliver alerts, track locations, and serve the command dashboard at 2 AM on a holiday weekend with the same reliability as a Tuesday morning.'
      },
      {
        title: 'No Single Point of Failure',
        text: 'If a network connection drops during transport, the safeguard continues recording locally and syncs when connectivity returns. If the primary database fails, a replica takes over. The audit trail has no gaps.'
      },
      {
        title: 'One Record That Cannot Be Disputed',
        text: 'When the sheriff asks what happened during a transport incident, the answer comes from one record written in real time by the system \u2014 not assembled after the fact from memory and paper logs. The record is timestamped, immutable, and complete.'
      },
      {
        title: 'From First Customer to Full Market',
        text: 'The 12-week build is not a throwaway prototype. It is the same system that ships to the first paying customer and scales to 50 departments without a rewrite. First market release in six months. DoD, law enforcement, and manufacturing all run on the same core.'
      }
    ]
  },
  {
    id: 'decision',
    kind: 'decision',
    step: '14',
    kicker: 'Decision',
    title: 'HLDA has a practical path from concept to first market release with PSG.',
    summary:
      'Every week without a committed build partner is a week the market window narrows. PSG is ready to begin the 12-week core build on your signal.',
    decisionStats: [
      { label: 'Next Step', value: 'Approve 12-Week Build' },
      { label: 'First Working Demo', value: 'Week 4' },
      { label: 'First Market Release', value: 'Month 6' }
    ]
  }
]

export {
  buildMilestones,
  phaseSystems,
  milestoneCards,
  ganttConfig,
  ganttItems,
  releaseGates
} from './technicalTaskData.js'

export const executiveSummaryCards = [
  {
    id: 'ES1',
    title: 'What HLDA Is',
    summary:
      'HLDA is one system for asset traceability, live alerts, cargo status, mission support, and reporting built around a dependable shared operating picture.'
  },
  {
    id: 'ES2',
    title: 'Delivery Record',
    summary:
      'PSG built Labrat from scratch and supported it for Medical Management Professionals without a breach or major data-loss event.'
  },
  {
    id: 'ES3',
    title: 'Operational Scale',
    summary:
      'PSG also supports a liveops gaming platform serving 20M+ players, which proves the team already understands security, uptime, and scale.'
  },
  {
    id: 'ES4',
    title: 'What The First 12 Weeks Include',
    summary:
      'The first 12 weeks deliver secure access, live data intake, decision support, core workflows, and reporting, with high availability, redundancy, and data reliability built in from the start.'
  }
]

export const executiveSummarySections = [
  {
    id: 'psg',
    title: 'Why PSG Is Credible',
    items: [
      'PSG built Labrat from scratch and handled the full technical workload behind it.',
      'Across roughly half a decade, Labrat had no breach and no major data-loss event.',
      'PSG combines regulated-system discipline, defense-sector awareness, and current high-scale gaming liveops experience.',
      'PSG would approach HLDA as a long-term build partner with the same people staying close to the platform as it grows.'
    ]
  },
  {
    id: 'scope',
    title: 'Phase One Scope',
    items: [
      'Secure login and access control for the web console and field-facing flows.',
      'Bluetooth/device intake, partner-feed intake, and a clean ingest layer.',
      'Incident handling, cargo tracking, custody tracking, mission views, and reporting.',
      'Operational controls, observability, and rollback paths for safe demos and early release use.'
    ]
  },
  {
    id: 'proof',
    title: 'What The First 12 Weeks Prove',
    items: [
      'A single platform can replace fragmented traceability and status workflows.',
      'High availability, redundancy, and data reliability can be built into the system from day one.',
      'Field data and partner updates can produce one current operational picture.',
      'Reporting can be generated from system history instead of manual reconstruction.'
    ]
  },
  {
    id: 'result',
    title: 'What Leadership Gets In The First 12 Weeks',
    items: [
      'A working phase-one platform that demonstrates the core HLDA workflows end to end.',
      'A base system that is understandable, modular, and ready for later expansion.',
      'A concrete basis for carrying HLDA into first market release.',
      'Confidence that the system was built by a team with real security and uptime experience and did not cut corners on the first release.'
    ]
  }
]

export const topRisks = [
  {
    id: 'R1',
    title: 'Scope grows before the first release path is settled',
    mitigation:
      'Keep phase one anchored on traceability, alerting, mission support, cargo visibility, and reporting. Defer adjacent ideas.',
    severity: 'High',
    probability: 66,
    impact: 91
  },
  {
    id: 'R2',
    title: 'Device and partner integrations slip',
    mitigation:
      'Stand up adapters early, keep replayable demo data ready, and switch to live feeds as they stabilize.',
    severity: 'High',
    probability: 58,
    impact: 89
  },
  {
    id: 'R3',
    title: 'Users experience separate tools instead of one workflow',
    mitigation:
      'Keep the product centered on one shared picture across field operators, commanders, and leadership.',
    severity: 'Medium',
    probability: 44,
    impact: 81
  }
]

export const decisionAsks = [
  'Approve PSG to build HLDA as a reliable operational platform, starting with the 12-week core build.',
  'Lock the kickoff date and define the weekly review cadence.',
  "The system that followed Deputy Reyes' transport from armory to alert to leadership brief \u2014 that is what week 12 delivers.",
  'The interactive site behind this pitch is itself a demonstration of how PSG builds \u2014 clear structure, working software, and nothing that requires apology.'
]
