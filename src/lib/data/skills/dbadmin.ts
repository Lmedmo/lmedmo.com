import type { SkillTemp } from "#lib/data";


export const SKILL_DBADMIN: SkillTemp = {
    name: "Database Administration",
    details: "Experience related to the technical implementation of database systems. This includes the installation and configuration of a DBMS, the process of integrating databases with existing or planned systems (ex. integrating MSSQL with Microsoft Endpoint Configuration Management (MECM) Sites and System Hierarchies), monitoring database performance, performing version updates to the DBMS, migrating data structures, importing/exporting data, troubleshooting, and performing database backups and recoveries.",
    meta: { 
        iconkey: "databaseD", 
        last_updated: "", 
        hide: false, 
        topickeys: ["mssqlL"], 
        links: []
    }
};
export const SKILL_DBDESIGN: SkillTemp = {
    name: "Database Design",
    details: "Deep knowledge of concepts foundational to the process of choosing, designing, and implementing organized data-structures that are reliable, performant, can scale easily. This includes identifying core entity relationships (i.e. 1:1, 1:M, M:M), modeling database schemas using entity-relationship diagrams, and normalizing data-structures (1NF, 2NF, 3NF, etc.).",
    meta: { 
        iconkey: "databaseD", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_DBMS: SkillTemp = {
    name: "Database Management Systems (DBMS)",
    details: "Experience working with a wide variety database systems, including MySQL or MariaDB, Microsoft SQL Server, PostgreSQL, SurrealDB, and SQLite.",
    meta: { 
        iconkey: "databaseD", 
        last_updated: "", 
        hide: false, 
        topickeys: ["mysql", "mssqlL", "postgresql", "surrealdb", "sqliteL"], 
        links: []
    }
};
export const SKILL_DBTOOLS: SkillTemp = {
    name: "Tools",
    details: "Experience using administrative applications such as MySQL Workbench, MS SQL Server Management Studio (SSMS), and DBeaver.",
    meta: { 
        iconkey: "databaseD", 
        last_updated: "", 
        hide: false, 
        topickeys: [ "mysqlwrkb", "ssms", "dbeaverL" ], 
        links: []
    }
};
export const SKILL_DBAPIS: SkillTemp = {
    name: "APIs",
    details: "Experience implementing backend APIs / ORMs, such as SQLx and Diesel ORM, for the purpose of building both server-side rendered web-applications with a backend database server, and native desktop & mobile applications (cross-platform — MacOS, Windows, Linux, iOS, and Android) that use application embedded data stores.",
    meta: { 
        iconkey: "databaseD", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};
export const SKILL_DBSQL: SkillTemp = {
    name: "SQL Scripting",
    details: "Experience writing scripts that use the many clauses, functions, and operators common across various flavors of SQL to perform tasks such as: Defining constraints to enforce data integrity — PRIMARY KEY, FOREIGN KEY, etc.; Manipulating tables — CREATE, SHOW, ALTER, DROP, etc.; Manipulating data / records — CREATE, SELECT, UPDATE, DELETE (CRUD); Single-table query operations such as Sorting, Grouping, & Filtering; Multi-table query operations or Joins — INNER, LEFT, RIGHT, FULL, etc.; Creating views and indexes, in addition to using character functions and concatenation to simplify and/or increase data-retrieval efficiency.",
    meta: { 
        iconkey: "database", 
        last_updated: "", 
        hide: false, 
        topickeys: [], 
        links: []
    }
};


export const DBADMIN_SKILLS: SkillTemp[] = [
    SKILL_DBADMIN,
    SKILL_DBDESIGN,
    SKILL_DBMS,
    SKILL_DBTOOLS,
    SKILL_DBAPIS,
    SKILL_DBSQL
];