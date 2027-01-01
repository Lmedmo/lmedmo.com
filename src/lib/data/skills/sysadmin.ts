import type { SkillTemp } from "#lib/data";


export const SKILL_WINADMIN: SkillTemp = {
    name: "Windows Server Administration",
    details: "Experience with configuring Windows Server as a Domain Controller, WSUS Server, MS SQL Server, DNS Server, DHCP Server, and Configuration Manager Primary Site. Also experienced with creating network drives/shares, managing system backups, setting up RAID, creating drive partitions and logical volumes, configuring BitLocker, adding/updating registry keys, etc.",
    meta: { 
        iconkey: "winserverL", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "mssql" ], 
        links: []
    }
};
export const SKILL_DOMAINADMIN: SkillTemp = {
    name: "Active Directory",
    details: "Experience performing many tasks associated with Active Directory Domain Services such as: creating and managing user accounts, computer objects, organizational units (OUs), and computer/user object groups; enforcing group policies (GPOs); configuring smart-card authentication; configuring Kerberos policies; changing user passwords and password policies; setting user permissions; using LDAP APIs to enable security features such as MFA and SSO; etc.",
    meta: { 
        iconkey: "ad", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_MSADMIN: SkillTemp = {
    name: "Microsoft 365 Administration",
    details: "Experience performing administrative tasks related to M365 applications (Teams, Sharepoint, Exchange, PowerApps, etc.) such as enabling or disabling features, managing user permissions, etc.",
    meta: { 
        iconkey: "m365L", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_CONTAINER: SkillTemp = {
    name: "Containerization",
    details: "Experience building, deploying, and managing Docker, Podman, and LXC containers.",
    meta: { 
        iconkey: "container", 
        last_updated: "", 
        hide: false, 
        topickeys: ["docker", "podman"], 
        links: []
    }
};
export const SKILL_VIRTMCH: SkillTemp = {
    name: "Virtualization (VMs)",
    details: "Ability to perform tasks such as: creating and configuring virtual machines (guests), along with virtual network switches, bridges, and subnets for managing traffic between VMs and other devices; monitoring VM performance and adjusting resource allocations based on utilization; and assessing Host hardware and physical infrastructure requirements for the purpose of building virtual machine servers, implementing storage virtualization in the form of a virtual SAN or virtual NAS device, or in the context of testing/simulating system architectures. Experience applies to both type 1 (bare metal) and type 2 (desktop/hosted) hypervisors, such as: Type 1 -- VMware vSphere (ESX/ESXi + vCenter), Microsoft Hyper-V, Proxmox VE, and Xen (XCP-ng/XenServer); Type 2 -- Oracle VirtualBox, VMware Workstation, VMware Fusion, Parallels, and QEMU",
    meta: { 
        iconkey: "vm", 
        last_updated: "", 
        hide: false, 
        topickeys: ["hyperv", "vmware", "proxmox"], 
        links: []
    }
};
export const SKILL_ENDPTADMIN: SkillTemp = {
    name: "Endpoint Configuration",
    details: "Experience using tools such as Ivanti MobileIron, HCL BigFix (IBM BigFix) or Microsoft Intune (formerly SCCM and MECM) along with Microsoft Deployment Toolkit (MDT), to perform device management, configuration, and security compliance related tasks such as: Windows Image file (.wim) creation and deployment; Software packaging and distribution (via Configuration Manager 'Collections'); Creating, deploying, monitoring, and rolling back patches (also called 'Fixlets' in BigFix); Orchestrating configuration changes by creating multi-action groups, baselines, and scheduling actions for after hours (applies to BigFix)",
    meta: { 
        iconkey: "mecm", 
        last_updated: "", 
        hide: false, 
        topickeys: ["bigfix", "mecm"], 
        links: []
    }
};
export const SKILL_LINUX: SkillTemp = {
    name: "Linux / Unix Administration",
    details: "Experience that applies to both server and endpoint/desktop linux distributions such as: Ubuntu, Debian, Red Hat / Fedora (RHEL), CentOS, Kali Linux, Manjaro, NixOS, OpenSUSE, etc., and includes performing tasks such as: OS installation and device imaging; Working with the terminal / command-line; Writing shell scripts (Bash, Zsh, etc.); Managing the filesystem; Managing drive partitions and logical volumes; Deploying servers and self-hosting services/applications; Managing system processes; Managing Users; Managing connected devices such as printers; Managing system logs; Monitoring system performance; Performing system backups and restoration; Configuring network connections; Troubleshooting issues and performing diagnostics",
    meta: { 
        iconkey: "linux", 
        last_updated: "", 
        hide: false, 
        topickeys: ["ubuntu", "nixos", "rhel"], 
        links: []
    }
};


export const SYSADMIN_SKILLS: SkillTemp[] = [
    SKILL_VIRTMCH,
    SKILL_LINUX,
    SKILL_ENDPTADMIN,
    SKILL_CONTAINER,
    SKILL_WINADMIN,
    SKILL_DOMAINADMIN,
    SKILL_MSADMIN
];