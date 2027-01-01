import type { SkillTemp } from "#lib/data";


export const SKILL_FIGMA: SkillTemp = {
    name: "Figma",
    details: "Experience using Figma's wide selection of tools and features to create a variety of different Icons, documents, and application interface mockups.",
    meta: { 
        iconkey: "figmaL", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_ADOBECC: SkillTemp = {
    name: "Adobe Creative Cloud",
    details: "Experience using primarily Photoshop and Illustrator for general photo editing and creating graphical assets useful in UI mockups, branding, diagrams, etc.",
    meta: { 
        iconkey: "adobeccRb", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_AUTODESK: SkillTemp = {
    name: "Autodesk",
    details: "Experience using tools such as AutoCAD and Fusion for generating 3D mockups and prototypes of various items, components, and structures for demonstration purposes and/or production via 3D Printing or CNC cutting.",
    meta: { 
        iconkey: "autodeskL", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_OTHERDES: SkillTemp = {
    name: "Other tools",
    details: "Experience using and evaluating other tools such as Spline, Affinity Photo, Affinity Designer, Apple Motion, Framer, ProtoPie and Sketch.",
    meta: { 
        iconkey: "design", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "spline", "sketch" ], 
        links: []
    }
};


export const DESIGN_SKILLS: SkillTemp[] = [
    SKILL_FIGMA,
    SKILL_ADOBECC,
    SKILL_AUTODESK,
    SKILL_OTHERDES
];