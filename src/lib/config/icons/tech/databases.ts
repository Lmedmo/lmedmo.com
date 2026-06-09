import { asset } from "$app/paths";
import type { AppIconTemp } from "$lib/config";


export const DB_PATH: string = "/icons/_tech/_databases";

export const DB_ICON: AppIconTemp = {
    key: "database",
    src: asset(`${DB_PATH}/database/v3.4-database--3d-std-x1-195br-256p.png`),
    alt: "database-icon",
    color: "#0080FF"
}
export const DBSQL_ICON: AppIconTemp = {
    key: "dbsql",
    src: asset(`${DB_PATH}/database/v3.4-database--3d-std-x1-195br-256p.png`),
    alt: "database-icon",
    color: "#0080FF"
}
export const DBAPI_ICON: AppIconTemp = {
    key: "dbapi",
    src: asset(`${DB_PATH}/database/v3.4-database--3d-std-x1-195br-256p.png`),
    alt: "database-icon",
    color: "#0080FF"
}
export const DBTOOLS_ICON: AppIconTemp = {
    key: "dbtools",
    src: asset(`${DB_PATH}/database/v3.4-database--3d-std-x1-195br-256p.png`),
    alt: "database-icon",
    color: "#0080FF"
}
export const DBMS_ICON: AppIconTemp = {
    key: "dbms",
    src: asset(`${DB_PATH}/database/v3.4-database--3d-std-x1-195br-256p.png`),
    alt: "database-icon",
    color: "#0080FF"
}
export const DBDESIGN_ICON: AppIconTemp = {
    key: "dbdesign",
    src: asset(`${DB_PATH}/database/v3.4-database--3d-std-x1-195br-256p.png`),
    alt: "database-icon",
    color: "#0080FF"
}

export const MSSQL_ICON: AppIconTemp = {
    key: "mssql",
    src: asset(`${DB_PATH}/mssql/v3.4-mssql--3d-alt_dk-x1-195br-256p.png`),
    alt: "mssql-icon",
    color: "#0064CC"
}
export const MYSQL_ICON: AppIconTemp = {
    key: "mysql",
    src: asset(`${DB_PATH}/mysql/v3.4-mysql--3d-std-x1-195br-256p.png`),
    alt: "mysql-icon",
    color: "#016F9E"
}
export const POSTGRESQL_ICON: AppIconTemp = {
    key: "postgresql",
    src: asset(`${DB_PATH}/postgresql/postgresql.png`),
    alt: "postgresql-icon",
    color: "#016F9E"
}

export const SQLITE_ICON: AppIconTemp = {
    key: "sqlite",
    src: asset(`${DB_PATH}/sqlite/v3.4-sqlite--3d-alt_lt-x1-195br-256p.png`),
    alt: "sqlite-icon",
    color: "#0080dc"
}



export const DB_ICONS: AppIconTemp[] = [
    DB_ICON,
    DBDESIGN_ICON,
    DBMS_ICON,
    DBTOOLS_ICON,
    DBAPI_ICON,
    DBSQL_ICON,
    MSSQL_ICON,
    MYSQL_ICON,
    POSTGRESQL_ICON,
    SQLITE_ICON
];