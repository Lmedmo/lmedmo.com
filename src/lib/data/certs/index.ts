import type { CertificateInfoTemp } from "./creds";
import { CRED_SECPRO, CRED_NOCTI, CRED_USGOVOPM, CRED_KCTCS } from "./creds";


export * from './creds';


export const CERTS_INFO: CertificateInfoTemp[] = [ CRED_SECPRO, CRED_NOCTI, CRED_USGOVOPM, CRED_KCTCS ];