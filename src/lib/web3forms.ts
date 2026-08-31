/**
 * Web3Forms — the only "backend" this app has.
 *
 * The app itself is server-less; images are processed and downloaded entirely
 * in the browser. Web3Forms is used purely so the contact and feedback forms
 * can reach an inbox without us running anything. No image or file ever goes
 * through it — only the text a visitor typed.
 *
 * The access key is public by design: Web3Forms keys are meant to sit in
 * client-side code, and a key can only deliver mail to the address it was
 * registered with. It will appear in the built JavaScript, which is expected.
 */
const ACCESS_KEY = '25ecd84d-622a-4001-b1a0-cc77f08b125e';
const ENDPOINT = 'https://api.web3forms.com/submit';

export interface Web3FormsFields {
  /** Subject line of the email you receive. */
  subject?: string;
  /** Visitor's address — Web3Forms sets it as reply-to so you can just hit reply. */
  email?: string;
  /**
   * Honeypot. A real person leaves this empty; bots fill every field they find,
   * and Web3Forms drops anything where it is set.
   */
  botcheck?: string;
  /** Anything else is forwarded into the email body as a labelled line. */
  [key: string]: unknown;
}

/** Shape Web3Forms replies with. Older responses nest the message under `body`. */
interface Web3FormsResponse {
  success?: boolean;
  message?: string;
  body?: { message?: string };
}

/**
 * Post one form submission. Resolves on success, throws with the server's own
 * message on failure so the caller can show something useful.
 */
export async function submitToWeb3Forms(fields: Web3FormsFields): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ access_key: ACCESS_KEY, ...fields }),
  });

  let data: Web3FormsResponse | null = null;
  try {
    data = (await res.json()) as Web3FormsResponse;
  } catch {
    // A non-JSON body means something upstream broke; fall through to the throw.
  }

  // Web3Forms signals failure both by status and by `success: false`, so check both.
  if (!res.ok || !data?.success) {
    throw new Error(
      data?.message ?? data?.body?.message ?? `Could not send (HTTP ${res.status}).`,
    );
  }
}
