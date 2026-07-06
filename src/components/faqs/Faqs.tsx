

import { useState } from 'react';
import styles from './faqs.module.css';



const faqData = [
  {
    id: 1,
    question: 'What are Aligners?',
    answer: 'Clear, removable orthodontic trays custom-made to gradually move teeth into alignment as an alternative to braces.'
  },
  {
    id: 2,
    question: 'How do Aligners work?',
    answer: 'Aligners apply gentle, controlled forces to teeth. You wear a series of trays, each slightly different, switching every 1–2 weeks as directed.'
  },
  {
    id: 3,
    question: 'Can any dentist do irregular teeth treatment?',
    answer: 'Many general dentists can provide aligner treatment, but complex cases may require an orthodontist. A consultation will determine the right provider.'
  },
  {
    id: 4,
    question: 'Are there any restriction on eating or drinking?',
    answer: 'Remove aligners before eating or drinking anything other than water. Brush your teeth before reinserting to keep aligners clean.'
  },
  {
    id: 5,
    question: 'How long does the treatment take?',
    answer: 'Treatment typically ranges from several months to 18 months depending on severity; your provider will give an estimated timeline.'
  }
];

export default function Faqs() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="container py-5">
      <h2 className="sec-title text-center"> <span className="text-theme">Got Questions?</span> We’ve got answers</h2>
      <div>
        {faqData.map((faq) => (
          <div key={faq.id} className={styles.accordionItem}>
            <button
              className={styles.accordionHeader}
              onClick={() => toggleAccordion(faq.id)}
              aria-expanded={expandedId === faq.id}
            >
              <span className={styles.question}>{faq.question}</span>
              <span className={styles.icon}>
                {expandedId === faq.id ? '−' : '+'}
              </span>
            </button>
            {expandedId === faq.id && (
              <div className={styles.accordionContent}>
                <p className={styles.answer}>{faq.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
