import { Check, CheckCheck, Clock, FileText, Globe, QrCode } from "lucide-react";
import { steps } from "@/lib/site";

/** The three states of a WhatsApp message mark the three steps: sent, delivered, read. */
const ticks = [Check, CheckCheck, CheckCheck];

function StepPreview({ step }: { step: number }) {
  return (
    <div className="step-art" aria-hidden="true">
      {step === 0 && (
        <div className="step-card">
          <strong>Sweet Crumbs Bakery</strong>
          <small>Friendly · Helpful</small>
          <ul>
            <li><Globe size={16} /> Your website</li>
            <li><FileText size={16} /> Price list.pdf</li>
            <li><Clock size={16} /> Opening hours</li>
          </ul>
        </div>
      )}
      {step === 1 && (
        <div className="step-qr">
          <QrCode size={112} strokeWidth={1.5} />
          <span />
        </div>
      )}
      {step === 2 && (
        <div className="step-chat">
          <span>Can I order for tomorrow?</span>
          <span>Yes! What time works for you? <CheckCheck size={16} /></span>
        </div>
      )}
    </div>
  );
}

export function Steps() {
  return (
    <ol className="steps">
      {steps.map((step, i) => {
        const Tick = ticks[i];
        return (
          <li key={step.title}>
            <span className="step-tick" aria-hidden="true"><Tick size={24} strokeWidth={2.2} /></span>
            <div className="step-copy">
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
            <StepPreview step={i} />
          </li>
        );
      })}
    </ol>
  );
}
