// Certification stamps printed on the receipt, keyed by farm ID in the
// production database (17 = FINCA ALAMEDA). IDs differ in other databases.
const stamps: { fincaId: number; lines: [string, string, string] }[] = [
    { fincaId: 17, lines: ["PRODUCTO CERTIFICADO", "GLOBALG.A.P.", "GGN 4056186472984"] },
]

export const receiptStampColor = "#000000"

export function receiptStampFor(fincaId: number | null | undefined): [string, string, string] | null {
    return stamps.find(stamp => stamp.fincaId === fincaId)?.lines ?? null
}
