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
  // When the person took office (ISO 8601), and the same in words.
  since: string;
  served: string;
  // How the person came to the board, and which offices they hold or held.
  note: string;
}

export interface FormerDirector extends Director {
  // When the person left office (ISO 8601), the date in words, and how.
  until: string;
  left: string;
  how: string;
}

export const boardStatus = {
  updated: "December 7, 2026",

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
        "Joshua Behrenbrinker resigned November 19, 2026. Texas requires at least three directors. A candidate has agreed to take the open seat and serve as Secretary and Treasurer. Until the seat is filled, every written consent needs both directors in office, and a meeting needs both for a quorum.",
    },
  ] satisfies StatusItem[],

  // Directors in office now.
  board: [
    {
      name: "Ricardo A. Vega Jr.",
      roles: "Director · Chair of the Board · President",
      since: "2024-03-20T00:00:00-05:00",
      served: "since March 20, 2024",
      note: "Initial director named in the Certificate of Formation. Elected Chair of the Board and President by the October 2026 board consent.",
    },
    {
      name: "David Flesch",
      roles: "Director",
      since: "2026-09-30T00:00:00-05:00",
      served: "since September 30, 2026",
      note: "Appointed by the Action of the Sole Remaining Director after signing the Consent to Serve.",
    },
  ] satisfies Director[],

  // Everyone who has stepped down, oldest first. The record stays: what they
  // signed while in office still counts and is shown as signed by a director at
  // the time. Their portal links and sessions stop working, and they cannot sign
  // anything new.
  formerDirectors: [
    {
      name: "Carri A. Pluskey",
      roles: "Director · Secretary · Treasurer",
      since: "2024-03-20T00:00:00-05:00",
      until: "2026-05-14T00:00:00-05:00",
      left: "May 2026",
      served: "March 20, 2024 to May 2026",
      note: "Initial director named in the Certificate of Formation. Listed as Secretary and Treasurer on the 2025 Public Information Report.",
      how: "resigned by written notice sent by certified mail on May 14, 2026, effective on receipt",
    },
    {
      name: "Dylan Z. Vega",
      roles: "Director · Chief Technology Officer",
      since: "2024-03-20T00:00:00-05:00",
      until: "2026-05-14T00:00:00-05:00",
      left: "May 2026",
      served: "March 20, 2024 to May 2026",
      note: "Initial director named in the Certificate of Formation. Listed as Chief Technology Officer on the 2025 Public Information Report.",
      how: "resigned by written notice sent by certified mail on May 14, 2026, effective on receipt",
    },
    {
      name: "Joshua Behrenbrinker",
      roles: "Director · Secretary · Treasurer",
      since: "2026-09-30T00:00:00-05:00",
      until: "2026-11-19T11:18:00-06:00",
      left: "November 19, 2026",
      served: "September 30 to November 19, 2026",
      note: "Appointed by the Action of the Sole Remaining Director after signing the Consent to Serve. Elected Secretary and Treasurer by the October 2026 board consent.",
      how: "resigned by written notice, effective immediately; receipt acknowledged by the Chair the same day",
    },
  ] satisfies FormerDirector[],

  boardNote:
    "Joshua Behrenbrinker resigned as director, Secretary and Treasurer on November 19, 2026, effective that day. Texas requires at least three directors, so the board is filling the open seat, and the offices of Secretary and Treasurer are vacant until the board elects them. The Comptroller's record still shows the officers on the 2026 Public Information Report until an updated report is filed.",

  openItems: [
    {
      title: "Sign the record of resignation",
      owner: "David",
      detail:
        "A written consent in the Documents tab records Joshua Behrenbrinker's resignation and thanks him for his service, keeps what he signed in office valid, records the vacancies, ends his backup-signer designation, and directs the records and state filings to be updated. Ricardo signed it November 29, 2026.",
    },
    {
      title: "Fill the open seat and elect a Secretary and a Treasurer",
      owner: "Ricardo and David",
      detail:
        "The candidate signs the Consent to Serve as Director and the Consent to Serve as Treasurer in the Documents tab. Then both directors sign one written consent that seats the new director and elects the officers.",
    },
    {
      title: "Adopt the Conflict of Interest Policy",
      owner: "All directors",
      detail:
        "Motion 2026-02 on the Vote tab. It is adopted when every director in office votes Aye.",
    },
    {
      title: "Keep one signer on the account",
      owner: "All directors",
      detail:
        "Instead of naming a backup signer, the board plans to keep one signer, the President. The consent electing the new officers is to say so and to require one other director's written approval of any payment over $1,000. Until then, those payments need every director's written approval.",
    },
    {
      title: "Reissue the mission statement and purpose amendment",
      owner: "Ricardo",
      detail:
        "Withdrawn November 30, 2026: it required three directors, and one stepped down before the third signature. It will be reissued after the open seat is filled, so the full board signs it once.",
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
        "Credit Union of Texas Non-Profit Business Checking (no monthly fee). Opens with the President as the only signer once the record of resignation is adopted. Then report the account to the board.",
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
      date: "Nov 30, 2026",
      title: "Mission amendment withdrawn",
      detail: "It required three directors and one stepped down. It will be reissued once the open seat is filled.",
    },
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
