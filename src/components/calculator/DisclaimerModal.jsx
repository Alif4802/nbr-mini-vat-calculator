import { useState } from 'react';
import Modal from '../ui/Modal.jsx';
import Button from '../ui/Button.jsx';

export default function DisclaimerModal() {
  // Session-only: resets on page reload, no localStorage. Simple on purpose —
  // this is a disclosure, not a consent-tracking system.
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Before you start">
      <div className="space-y-3 text-sm text-ink/80">
        <p>
          This calculator is an independent, open-source project. It is not affiliated with,
          endorsed by, or connected to the National Board of Revenue, the Revenue Policy
          Division, the Revenue Management Division, or any Government of Bangladesh body.
        </p>
        <p>
          Figures shown are indicative only. Confirm any VAT, Supplementary Duty, or withholding
          amount against the current gazetted SRO or a licensed accountant before using it in an
          actual filing or invoice.
        </p>
      </div>
      <div className="mt-5 flex justify-end">
        <Button onClick={() => setIsOpen(false)}>Understood</Button>
      </div>
    </Modal>
  );
}
