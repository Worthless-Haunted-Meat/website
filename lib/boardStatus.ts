export type StatusLevel = "good" | "pending" | "action";

export interface StatusItem {
  label: string;
  level: StatusLevel;
  value: string;
  detail: string;
}

export interface OpenItem {
  title: string;
  owner: string;
  due?: string;
  detail: string;
}

export interface Deadline {
  date: string;
  title: string;
  detail: string;
}

export interface TimelineEntry {
  date: string;
  title: string;
  detail: string;
}

export interface Person {
  name: string;
  roles: string;
}

export interface Director extends Person {
  // When the person took office (ISO 8601).
  since: string;
}

export interface FormerDirector extends Director {
  // When the person left office (ISO 8601) and how to show it.
  until: string;
  left: string;
  served: string;
  how: string;
}

export const boardStatus = {
  updated: "November 29, 2026",

  standing: [
    {
      label: "Right to do business in Texas",
      level: "good",
      value: "Active",
      detail:
        "Restored. The Comptroller's record dated October 12, 2026 shows WHM active again after the 2026 Public Information Report was mailed October 1.",
    },
    {
      label: "Texas Secretary of State",
      level: "good",
      value: "Active",
      detail: "File No. 0805483107, formed March 20, 2024.",
    },
    {
      label: "IRS 501(c)(3)",
      level: "good",
      value: "Exempt",
      detail:
        "Public charity under 170(b)(1)(A)(vi). Determination letter dated August 28, 2024. The 2025 990-N e-Postcard is filed.",
    },
    {
      label: "Registered agent",
      level: "good",
      value: "Northwest",
      detail:
        "Northwest Registered Agent, LLC, 5900 Balcones Drive, STE 100, Austin. The state record shows the change.",
    },
    {
      label: "Texas franchise tax exemption",
      level: "pending",
      value: "Submitted",
      detail:
        "Form AP-204 was emailed to the Comptroller on October 14, 2026. Once the Comptroller approves it, WHM no longer files the yearly franchise tax report that caused this year's forfeiture.",
    },
    {
      label: "Board seats",
      level: "action",
      value: "2 of 3 filled",
      detail:
        "Joshua Behrenbrinker resigned November 19, 2026. Texas requires at least three directors. The two directors in office can fill the seat; until then every written consent needs both of them, and a meeting needs both for a quorum.",
    },
  ] satisfies StatusItem[],

  board: [
    { name: "Ricardo A. Vega Jr.", roles: "Director · Chair of the Board · President", since: "2024-03-20T00:00:00-05:00" },
    { name: "David Flesch", roles: "Director", since: "2026-09-30T00:00:00-05:00" },
  ] satisfies Director[],

  // People who have stepped down. Their record stays: what they signed while in
  // office still counts and is shown as signed by a director at the time. Their
  // portal links and sessions stop working, and they cannot sign anything new.
  formerDirectors: [
    {
      name: "Joshua Behrenbrinker",
      roles: "Director · Secretary · Treasurer",
      since: "2026-09-30T00:00:00-05:00",
      until: "2026-11-19T11:18:00-06:00",
      left: "November 19, 2026",
      served: "September 30 to November 19, 2026",
      how: "resigned by written notice, effective immediately",
    },
  ] satisfies FormerDirector[],

  boardNote:
    "Joshua Behrenbrinker resigned as director, Secretary and Treasurer on November 19, 2026, effective that day. Texas requires at least three directors, so the board is filling the open seat, and the offices of Secretary and Treasurer are vacant. The Comptroller's record still shows the officers on the 2026 Public Information Report until an updated report is filed.",

  openItems: [
    {
      title: "Fill the open board seat",
      owner: "Ricardo and David",
      detail:
        "The candidate signs the Consent to Serve in the Documents tab; then both directors sign a written consent electing them. The board then elects a Secretary and a Treasurer.",
    },
    {
      title: "Replace the backup signer in the October 2026 consent",
      owner: "Ricardo and David",
      detail:
        "Resolution 3 names Joshua Behrenbrinker as backup signer on the Credit Union of Texas account. He has resigned, so the board names a new second signer before the account opens, and Credit Union of Texas is told.",
    },
    {
      title: "Reissue the mission statement and purpose amendment",
      owner: "Ricardo",
      detail:
        "The posted consent names three directors, one of whom has resigned, so it cannot be adopted as written. It will be reissued for the directors in office. Please do not sign the current version.",
    },
    {
      title: "File the Certificate of Amendment (Form 424)",
      owner: "Ricardo",
      due: "After the reissued amendment is adopted",
      detail: "File with the Texas Secretary of State ($25) and keep the file-stamped copy in the records.",
    },
    {
      title: "Open the CUTX account",
      owner: "Ricardo",
      detail:
        "Credit Union of Texas Non-Profit Business Checking (no monthly fee). Waits on the new second signer. Then report the account to the board.",
    },
    {
      title: "Update the officers on the state record",
      owner: "Ricardo",
      due: "After the seat and offices are filled",
      detail:
        "File an amended Public Information Report with the Comptroller listing the current directors and officers, with a cover letter explaining the resignation.",
    },
  ] satisfies OpenItem[],

  deadlines: [
    {
      date: "May 15, 2027",
      title: "IRS 990-N e-Postcard (tax year 2026)",
      detail: "Every year. Takes a few minutes online.",
    },
    {
      date: "May 15, 2027",
      title: "Texas franchise tax report and Public Information Report",
      detail: "Only until the AP-204 exemption is approved. Missing it is what forfeited WHM in 2026.",
    },
    {
      date: "October 12, 2027",
      title: "Registered agent renewal",
      detail: "Northwest invoices about a year after signup ($125/yr).",
    },
  ] satisfies Deadline[],

  timeline: [
    {
      date: "Nov 19, 2026",
      title: "Joshua Behrenbrinker resigns",
      detail: "Resigned as director, Secretary and Treasurer by email, effective immediately. Two directors remain.",
    },
    {
      date: "Nov 1, 2026",
      title: "October 2026 board consent adopted",
      detail: "Signed by all three directors then in office. Elects officers, authorizes the credit union account and fixes the quorum.",
    },
    {
      date: "Oct 16, 2026",
      title: "Mission and purpose amendment sent to the board",
      detail: "Written consent posted for signature; once signed, Form 424 is filed with the Secretary of State.",
    },
    {
      date: "Oct 15, 2026",
      title: "Credit union chosen",
      detail: "Credit Union of Texas (CUTX), Non-Profit Business Checking.",
    },
    {
      date: "Oct 14, 2026",
      title: "Board consent revised",
      detail: "Credit union instead of Chase, Josh added as backup signer, both signers required over $1,000.",
    },
    {
      date: "Oct 14, 2026",
      title: "AP-204 submitted",
      detail: "Exemption application and IRS determination letter emailed to the Comptroller.",
    },
    {
      date: "Oct 13, 2026",
      title: "Registered agent hired; AP-204 prepared",
      detail:
        "Northwest Registered Agent replaces the Watauga home address as WHM's registered office. Change filing is underway.",
    },
    {
      date: "Oct 12, 2026",
      title: "Right to do business restored",
      detail: "Comptroller record shows WHM active, with the 2026 officers and the Dallas mailing address.",
    },
    {
      date: "Oct 1, 2026",
      title: "2026 Public Information Report mailed",
      detail: "Sent certified to the Comptroller with a tax clearance letter request.",
    },
  ] satisfies TimelineEntry[],

  addresses: {
    mailing: "5473 Blair Rd Ste 100, PMB 424261, Dallas, TX 75231-4227",
    registeredOffice: "5900 Balcones Drive, STE 100, Austin, TX 78731 (Northwest Registered Agent, LLC)",
  },
};
