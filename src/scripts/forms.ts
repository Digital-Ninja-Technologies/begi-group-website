import { currentRef } from './referral';

// Sends enquiry forms to PUBLIC_FORMS_ENDPOINT. Until that is set, the form
// tells the visitor to email instead, so nothing is silently lost.
export function wireForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-enquiry]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('.form-status');
    const fallback = form.dataset.fallbackEmail ?? '';
    const show = (kind: 'ok' | 'warn' | 'error', msg: string) => {
      if (!status) return;
      status.hidden = false; status.dataset.kind = kind; status.textContent = msg;
      status.focus();
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const ref = form.querySelector<HTMLInputElement>('input[name="ref"]');
      if (ref) ref.value = currentRef();

      const endpoint = form.getAttribute('action');
      if (!endpoint) {
        show('warn', `Online enquiries are not switched on yet. Please email ${fallback} and we will reply.`);
        return;
      }
      const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      if (btn) btn.disabled = true;
      try {
        const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        show('ok', form.dataset.success ?? 'Thank you. We have received your message and will be in touch.');
      } catch {
        show('error', `Sorry, your message did not send. Please try again or email ${fallback}.`);
      } finally {
        if (btn) btn.disabled = false;
      }
    });
  });
}
