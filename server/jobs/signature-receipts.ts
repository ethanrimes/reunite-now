import { sendEmail } from "../email/delivery";
import { signatureMessage, signatureSubject } from "../email/signature-message";
import { db, transaction } from "../storage/db";
import { acrossRegions, routed } from "../storage/regions";

function claimReceipt() {
  return transaction(async (q) => {
    const {
      rows: [receipt],
    } = await q.query<{ user_id: string; email: string }>(
      `SELECT r.user_id,u.email FROM signature_receipts r JOIN users u ON u.id=r.user_id
           WHERE r.next_attempt_at<=now() AND u.email IS NOT NULL
             AND (r.first_attempt_at IS NULL OR r.first_attempt_at>now()-interval '23 hours')
           ORDER BY r.next_attempt_at LIMIT 1 FOR UPDATE OF r SKIP LOCKED`,
    );
    if (!receipt) return null;
    // Commit the attempt time before contacting Azure, so crash recovery
    // never reuses an ambiguous operation ID beyond its deduplication window.
    await q.query(
      `UPDATE signature_receipts SET first_attempt_at=coalesce(first_attempt_at,now()),
          next_attempt_at=now()+interval '5 minutes' WHERE user_id=$1`,
      [receipt.user_id],
    );
    return receipt;
  });
}

export async function deliverSignatureReceipts(
  appUrl: string,
  send = sendEmail,
) {
  const body = signatureMessage(appUrl);
  await acrossRegions(async () => {
    for (let i = 0; i < 20; i++) {
      const found = await routed(false, async () => {
        const receipt = await claimReceipt();
        if (!receipt) return false;
        try {
          await send(
            receipt.email,
            signatureSubject,
            body.text,
            `signature/${receipt.user_id}`,
            undefined,
            body.html,
          );
        } catch {
          console.error(
            "Petition confirmation was not accepted; receipt retained for retry",
          );
          return true;
        }
        await db.query("DELETE FROM signature_receipts WHERE user_id=$1", [
          receipt.user_id,
        ]);
        return true;
      });
      if (!found) break;
    }
  });
}
