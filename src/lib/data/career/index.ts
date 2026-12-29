import type { InfoMetadataTemp, LocationInfo } from "#lib/data";


export type EmployerIndustry = "IT Consulting" | "Contractor" | "Horse Racing" | "Casino/Gaming" | "Optical (Manufacturing)";
export interface JobTenureTemp {
    start: string;
    is_current: boolean;
    end: string;
}
export interface EmployerTemp {
    companyname: string;
    industry: EmployerIndustry[];
    location: LocationInfo;
    phone: number;
}
export interface JobDutyTemp {
    label: string;
    description: string;
}
export interface JobTemp {
    employer: EmployerTemp;
    titles: string[];
    tenure: JobTenureTemp;
    salary: string;
    duties: JobDutyTemp[];
    meta: InfoMetadataTemp;
}


//$ Employers
export const EMPLOYER_CDI: EmployerTemp = {
    companyname: "Churchill Downs Inc - Turfway Park + Newport Racing & Gaming",
    industry: [ "Horse Racing", "Casino/Gaming" ],
    location: { city: "Florence", state: "KY", country: "USA" },
    phone: 0, // Check #'s - 8593713000 ?
};
export const EMPLOYER_ABB: EmployerTemp = {
    companyname: "ABB Optical Group",
    industry: [ "Optical (Manufacturing)" ],
    location: { city: "Erlanger", state: "KY", country: "USA" },
    phone: 0, // Check #'s - 8593423800 ?
};
export const EMPLOYER_TLPG: EmployerTemp = {
    companyname: "The Linchpin Group LLC",
    industry: [ "IT Consulting", "Contractor" ],
    location: { city: "Erlanger", state: "KY", country: "USA" },
    phone: 0, // Check #'s - 8593423800 ?
};

//$ Job Duities
export const CDI_DUTIES: JobDutyTemp[] = [
    {
    label: "Enterprise Application Administration",
    description: "Provisioned & de-provisioned users and devices in Active Directory, configured and managed permissions/groups for applications such as Microsoft M365, Microsoft Exchange, Ivanti MobileIron, etc."
    },
    {
    label: "Information Gathering & Reporting",
    description: "Produced scheduled reports, SOPs, Asset Inventory Logs, System access audits, Knowledge-base articles, etc."
    },
    {
    label: "Network Administration",
    description: "Managed and configured Cisco enterprise switches and other devices (ex. configuring VLANs via SSH/Putty, performing administrative tasks in Cisco Call-Manager, etc.). Also created and modified existing DHCP reservations using Windows Server DHCP Server."
    },
    {
    label: "IT Service Requests & Incident Resolution",
    description: "Responded to and performed tasks within Ivanti Service Manager (ITSM). Regularly provided hardware & software maintenance, configuration, and repair for a wide range of devices, including laptop & desktop workstations (Windows/Mac), mobile devices (Android/iOS), POS terminals, kiosks, printers, scanners, etc."
    },
    {
    label: "Remote Access & VM Management",
    description: "Configured, Managed, and Provisioned/De-provisioned remote access to Windows Virtual Machine environments via RDP, VMWare vSphere, EV Reach, or SecureLink."
    },
    {
    label: "POS Administration",
    description: "Managed user accounts and product-record/menu-items in Oracle Micros (EMC / Symphony). Experience also includes POS workstation & handheld device imaging, configuration, calibration, and repair."
    },
    {
    label: "Site-Access & Identity Verification App Administration",
    description: "Installed, configured, and managed users, permissions & groups for applications such as iTrak, VeriDocs, KeyWatcher, etc."
    },
    {
    label: "Gaming Application Administration",
    description: "Installed, configured, and managed users, permissions & groups for applications such as Adept Mobile Dispatch System, Everi Apps (i.e. Trilogy, CashClub, Xchange Explorer, XView, etc.), Oasis 360, Oasis Loyalty, etc."
    },
    {
    label: "Financial & Compliance Application Administration",
    description: "Provisioned & de-provisioned access, managed permissions/groups, and configured settings for FABICash/FABITrack, Glory ATM & Cash-Recycler apps, kiosk management apps, etc."
    }
];
export const TLPG_DUTIES: JobDutyTemp[] = [
    {
        label: "Process Design & System Engineering:",
        description: "Planned & implemented the processes, systems, and infrastructure necessary to support the client (i.e. IRS-Criminal Investigation Division) & to fulfill the following contract requirements:- Establish a centralized Imaging Lab with the capacity to process an average of 120 laptops per day.- Produce detailed documentation (ie. SOPs, knowledge-base materials, reports, etc.) for a variety of operational initiatives.- Optimize and improve asset management systems and processes related to device inventorying, acquisition, and order fulfillment timelines."
    },
    {
        label: "System & Endpoint Administration:",
        description: "Built, tested, & deployed Windows 11 image (.WIM) files for a variety of device makes & models (ex. Dell Latitude/OptiPlex, HP EliteBook/ZBook) using Microsoft SCCM/MECM (Intune). Also performed regular administrative tasks concerning Active Directory and M365 Applications (i.e Word, PowerPoint, Excel, Access, Outlook/Exchange, Teams, Sharepoint/Lists, InfoPath/PowerApps, etc.)."
    },
    {
        label: "Security Administration:",
        description: "Enforced security-policy compliance within a large network consisting of thousands of endpoints utilizing vulnerability monitoring & detection tools (i.e. Tenable Nessus, Forescout), Identity and Access Management tools (i.e. CyberArk, Symantec Endpoint Encryption), and remediation/patching tools (i.e. HCL BigFix, Microsoft SCCM)."
    },
    {
        label: "Testing & System Integration (CI/CD):",
        description: "Coordinated daily with IRS System Administrators and cross-contractual Testing-Team members to conduct application testing, develop imaging Task Sequences in SCCM, and to build & deploy software packages (i.e. SCCM Collections), ensuring compatibility with the overall system image in use, as well as those in development."
    }
];
export const ABB_DUTIES: JobDutyTemp[] = [
    {
    label: "Operational Leadership",
    description: "End-to-End production supervision and coordination of personnel across department(s). Included responding to production issues, collecting & analyzing data regarding product quality and production rates, and developing tasks to ensure overall lab production goals were met or exceeded."
    },
    {
    label: "Lens Surfacing, Polishing, & Coating",
    description: "Experience operating, calibrating & performing maintenance tasks for a wide range of ophthalmic lens generators, polishers, hard-coaters, and anti-reflective coaters from machine manufacturers such as Satisloh, Ultra Optics, and Coburn Technologies."
    },
    {
    label: "CNC Machining & Finishing",
    description: "Experience operating, calibrating & performing maintenance tasks for a wide range of precision cutting machines, that includes small manually operated edgers (ex. Santinellli ME-1500, National Optronics 7E), mid-size high-precision 5-axis CNC machines (i.e. MEI EZ-Fit, MEI TBA), and large simultaneous multiphase cutters (i.e. MEI Racer, Schneider HSE modulo QS)."
    },
    {
    label: "Quality Control & Assembly",
    description: "Performed inspection of optical lenses & completed eyewear at each phase of production, using precision optical measurement tools (e.g. manual & digital lensometers) ensuring tolerances within defined ANSI standards for criteria such as optical power, prism, polarization, durability, defects, etc."
    }
];

//$ Jobs
export const JOBINFO_CDI: JobTemp = {
    employer: EMPLOYER_CDI,
    titles: [ "IT Specialist", "Systems Analyst" ],
    tenure: { start: "May 2024", is_current: false, end: "November 2025" },
    salary: "$XX,XXX.00 annually — Will provide upon request",
    duties: CDI_DUTIES,
    meta: { 
        iconkey: "turfwayD", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "cisco" ], 
        links: []
    }
};
export const JOBINFO_TLPG: JobTemp = {
    employer: EMPLOYER_TLPG,
    titles: [ "IT Specialist", "Systems Engineer" ],
    tenure: { start: "October 2022", is_current: false, end: "July 2023" },
    salary: "$XX,XXX.00 annually — Will provide upon request",
    duties: TLPG_DUTIES,
    meta: { 
        iconkey: "tlpg", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "sccm", "bigfix", "tenable", "cyberark", "forescout" ], 
        links: []
    }
};
export const JOBINFO_ABB: JobTemp = {
    employer: EMPLOYER_ABB,
    titles: [ "Lead Lab Technician" ],
    tenure: { start: "December 2019", is_current: false, end: "October 2022" },
    salary: "$XX,XXX.00 annually — Will provide upon request",
    duties: ABB_DUTIES,
    meta: { 
        iconkey: "abb", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "cnc" ], 
        links: []
    }
};


export const CAREER_INFO: JobTemp[] = [ JOBINFO_CDI, JOBINFO_TLPG, JOBINFO_ABB ];