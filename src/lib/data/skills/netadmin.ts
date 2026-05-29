import type { SkillTemp } from "$lib/data";


export const SKILL_NETPLAN: SkillTemp = {
    name: "Planning",
    details: "Experience with evaluating the specifications of infrastructure devices (routers, switches, access points, transceivers, racks, cooling, UPSs, cabling options, etc.) to determine appropriate solutions based upon parameters related to a project's defined scope or objectives / requirements.",
    meta: { 
        iconkey: "netplan", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_NETMODEL: SkillTemp = {
    name: "Modeling",
    details: "Experience with creating diagrams of logical and physical network topologies, as well rack diagrams, and using tools such as Cisco Packet Tracer and virtual machines to model and test implementations.",
    meta: { 
        iconkey: "netmodel", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_NETIMPL: SkillTemp = {
    name: "Implementation",
    details: "Experience installing and configuring network infrastructure devices (especially those from Cisco, Ubiquiti, Netgate, and Fortinet) that includes, but is not limited to, routers, switches, wireless access-points, firewalls, network controllers (ex. UniFi OS Server or UniFi Network Server), NAS devices, along with a variety of IoT devices.",
    meta: { 
        iconkey: "netimpl", 
        last_updated: "", 
        hide: false, 
        topickeys: ["unifi", "cisco", "pfsense"], 
        links: []
    }
};
export const SKILL_NETCFG: SkillTemp = {
    name: "Configuring",
    details: "Experience managing the configuration of network firewalls (UTM and NGFW devices), multilayer switches, and WLAN controllers to implement or enable features such as: Network Segmentation using VLANs, subnetting, and Demilitarized Zones (DMZs); IPv4 (NAT / DHCP) and IPv6 networks; Remote access over RDP or SSH; Access Control Lists (ACLs); MAC Address Filtering; Application Whitelisting; Rogue Host Protection; PXE (Network) Booting; Port Forwarding; Load Balancing; Intrusion Detection (IDS) & Intrusion Prevention (IPS); Internal DNS and VPNs.",
    meta: { 
        iconkey: "netcfg", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_NETMON: SkillTemp = {
    name: "Monitoring",
    details: "Experience performing network availability, utilization, and performance scanning/monitoring related tasks such as log analysis and task scheduling (using Event Viewer, the command prompt, and SIEM tools such Splunk), as well as port scanning using Zenmap or nmap.",
    meta: { 
        iconkey: "netmon", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_NETSERV: SkillTemp = {
    name: "Servicing",
    details: "Experience using a wide range of techniques, tools and methods to identify potential network issues, regardless of where it exists in the 7-Layer OSI Model (i.e. 1-Physical, 2-Data Link, 3-Network, 4-Transport, 5-Session, 6-Presentation, & 7-Application).",
    meta: { 
        iconkey: "netserv", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};


export const NETADMIN_SKILLS: SkillTemp[] = [
    SKILL_NETPLAN,
    SKILL_NETMODEL,
    SKILL_NETIMPL,
    SKILL_NETCFG,
    SKILL_NETMON,
    SKILL_NETSERV
];