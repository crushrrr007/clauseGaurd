import type { DocumentType } from "./schema"

export interface SampleDocument {
  id: string
  label: string
  description: string
  documentType: DocumentType
  text: string
}

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: "sketchy-lease",
    label: "Sketchy Apartment Lease",
    description: "A residential lease with several hidden traps",
    documentType: "lease",
    text: `RESIDENTIAL LEASE AGREEMENT

This Lease Agreement is entered into between Sunrise Property Holdings LLC ("Landlord") and the undersigned ("Tenant") for the premises at 4821 Maplewood Drive, Unit 12B.

1. TERM. The lease term is twelve (12) months commencing September 1. This lease shall automatically renew for successive twelve (12) month terms unless Tenant provides written notice of non-renewal at least one hundred twenty (120) days prior to the end of the then-current term.

2. RENT. Monthly rent is $1,850 due on the 1st of each month. A late fee of $150 plus $25 per additional day shall apply to any payment received after the 1st. Landlord may increase rent upon renewal by any amount at Landlord's sole discretion.

3. SECURITY DEPOSIT. Tenant shall pay a security deposit of $3,700. The deposit may be applied by Landlord to any cost, including ordinary wear and tear, repainting, and carpet cleaning, at Landlord's discretion. No timeline for return of the deposit is specified.

4. MAINTENANCE AND REPAIRS. Tenant is responsible for all repairs and maintenance to the premises, including plumbing, electrical, HVAC systems, and appliances, regardless of cause, up to $500 per incident.

5. ENTRY. Landlord or Landlord's agents may enter the premises at any time without prior notice for inspection, repairs, or showing the unit to prospective tenants or buyers.

6. EARLY TERMINATION. If Tenant vacates before the end of the term for any reason, Tenant remains liable for all rent due through the end of the term, plus a re-letting fee equal to two (2) months' rent.

7. ATTORNEY FEES. In any dispute arising under this lease, Tenant shall pay Landlord's attorney fees and costs regardless of the outcome of such dispute.

8. WAIVER. Tenant waives the right to trial by jury and agrees that any dispute shall be resolved by binding arbitration selected and paid for scheduling by Landlord.

9. UTILITIES. Tenant is responsible for all utilities. Landlord may bill Tenant for building common-area utilities allocated at Landlord's discretion.

10. GOVERNING LAW. This agreement is governed by the laws of the state in which the premises are located.

Signed: ______________________ (Tenant)   Date: __________`,
  },
  {
    id: "sketchy-freelance",
    label: "One-Sided Freelance Contract",
    description: "A client services agreement that quietly exploits the freelancer",
    documentType: "freelance_contract",
    text: `INDEPENDENT CONTRACTOR SERVICES AGREEMENT

This Agreement is between Meridian Digital Group Inc. ("Client") and the undersigned contractor ("Contractor") for design and development services.

1. SERVICES. Contractor shall perform the services described in any statement of work, along with any additional tasks Client may reasonably request from time to time at no additional charge.

2. COMPENSATION. Client shall pay Contractor a flat fee of $8,000 upon final acceptance of all deliverables. Client shall have sixty (60) days following acceptance to remit payment. Client may reject deliverables for any reason, in which case Contractor shall revise them until accepted, with unlimited revision rounds included in the flat fee.

3. INTELLECTUAL PROPERTY. All work product, including drafts, concepts, rejected designs, and any tools, code libraries, or techniques developed or used by Contractor during the engagement, shall be the exclusive property of Client immediately upon creation, regardless of whether payment has been made.

4. NON-COMPETE. During the term of this Agreement and for twenty-four (24) months thereafter, Contractor shall not provide similar services to any company operating in Client's industry or any adjacent industry, worldwide.

5. TERMINATION. Client may terminate this Agreement at any time without notice and without payment for work in progress. Contractor may terminate only with ninety (90) days' written notice and shall deliver all work in progress upon termination without additional compensation.

6. INDEMNIFICATION. Contractor shall indemnify and hold harmless Client from any and all claims, damages, and expenses of any kind arising from or related to the services, including claims arising from Client's own use or modification of the deliverables.

7. LIABILITY. Contractor's total liability is unlimited. Client's total liability under this Agreement shall not exceed $100.

8. CONFIDENTIALITY. Contractor shall keep all Client information confidential in perpetuity. This obligation has no expiration.

9. EXPENSES. Contractor is responsible for all expenses incurred in performing the services, including software licenses, stock assets, and travel requested by Client.

Signed: ______________________ (Contractor)   Date: __________`,
  },
  {
    id: "sketchy-tos",
    label: "Aggressive App Terms of Service",
    description: "A consumer app ToS with buried rights grabs",
    documentType: "terms_of_service",
    text: `TERMS OF SERVICE — SNAPVAULT PHOTO CLOUD

Welcome to SnapVault. By creating an account or uploading any content, you agree to these Terms.

1. LICENSE TO YOUR CONTENT. By uploading photos, videos, or other content, you grant SnapVault a perpetual, irrevocable, worldwide, royalty-free, sublicensable, and transferable license to use, reproduce, modify, create derivative works from, distribute, publicly display, and commercially exploit your content in any media, including for advertising and promotional purposes, without notice, attribution, or compensation to you. This license survives account deletion.

2. ACCOUNT TERMINATION. We may suspend or terminate your account at any time, for any reason or no reason, without notice. Upon termination, your access to stored content is immediately revoked. We are not obligated to provide copies of your content after termination.

3. CHANGES TO TERMS. We may modify these Terms at any time. Changes are effective immediately upon posting. Your continued use of the service constitutes acceptance. It is your responsibility to review the Terms daily.

4. SUBSCRIPTION AND BILLING. Paid plans renew automatically. Cancellation must be submitted in writing by postal mail at least thirty (30) days before the renewal date. No refunds are provided for any reason, including service discontinuation.

5. DISPUTE RESOLUTION. You agree to resolve all disputes through binding individual arbitration in our home jurisdiction. You waive your right to participate in any class action. You must bring any claim within thirty (30) days of the event giving rise to it or it is permanently barred.

6. WARRANTY AND LIABILITY. The service is provided "as is." We disclaim all warranties. Our total liability to you for any claim is limited to $5 or the amount you paid in the last month, whichever is less. We are not liable for loss of your content, even if caused by our negligence.

7. INDEMNITY. You agree to defend and indemnify SnapVault against any claim arising out of your use of the service, your content, or your violation of these Terms, including our attorney fees.

8. DATA. We may collect, analyze, and share usage data and content metadata with partners and advertisers as described in our Privacy Policy, which is incorporated by reference and may also change at any time.

Last updated: June 2026`,
  },
]

export function getSampleById(id: string): SampleDocument | undefined {
  return SAMPLE_DOCUMENTS.find((s) => s.id === id)
}
