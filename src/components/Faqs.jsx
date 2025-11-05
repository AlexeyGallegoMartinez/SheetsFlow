import Image from 'next/image'

import { Container } from '@/components/Container'
import backgroundImage from '@/images/background-faqs.jpg'

const faqs = [
  [
    {
      question:
        'Can employees submit timesheets and expenses from the same portal?',
      answer:
        'Yes. Employees can log hours and submit expenses all from one centralized dashboard — no separate logins or apps required.',
    },
    {
      question: 'How do managers approve requests?',
      answer:
        'Managers receive all pending approvals directly in their dashboard. They can review and approve timesheets or expenses with a single click.',
    },
    {
      question: 'Does the system support multiple roles and permissions?',
      answer:
        'Absolutely. You can assign employees, managers, and admin roles so everyone sees only what they need and approvals stay organized.',
    },
  ],
  [
    {
      question: 'Can I export data for payroll or accounting?',
      answer:
        'Yes. All reports can be exported to Excel or CSV formats, making it easy to integrate with your payroll or accounting software.',
    },
    {
      question: 'Is the app cloud-hosted or on-premise?',
      answer:
        'We currently host on secure cloud infrastructure (AWS), but we also offer custom on-premise deployments.',
    },
    {
      question: 'How secure is my company’s data?',
      answer:
        'Your data is encrypted both in transit and at rest. Access is fully role-based, and all activity is logged for traceability.',
    },
  ],
  [
    {
      question: 'Can the app handle multiple projects?',
      answer:
        'Yes. You can organize timesheets and expenses by project, making reporting and cost tracking much clearer.',
    },
    {
      question: 'Do you offer customizations or integrations?',
      answer:
        'We do. We can tailor workflows, add integrations, or deploy the platform in your preferred environment depending on your needs.',
    },
    {
      question: 'Is there a free trial or demo?',
      answer:
        'Yes! We offer a free demo and trial period so your team can explore the features and see how it fits into your workflow before committing.',
    },
  ],
]

export function Faqs() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-32"
    >
      <Image
        className="absolute top-0 left-1/2 max-w-none translate-x-[-30%] -translate-y-1/4"
        src={backgroundImage}
        alt=""
        width={1558}
        height={946}
        unoptimized
      />
      <Container className="relative">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2
            id="faq-title"
            className="font-display text-3xl tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg tracking-tight text-slate-700">
            If you can’t find what you’re looking for, our support team is here
            to help. Send us an email and we’ll get back to you as soon as
            possible.
          </p>
        </div>
        <ul
          role="list"
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3"
        >
          {faqs.map((column, columnIndex) => (
            <li key={columnIndex}>
              <ul role="list" className="flex flex-col gap-y-8">
                {column.map((faq, faqIndex) => (
                  <li key={faqIndex}>
                    <h3 className="font-display text-lg/7 text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-4 text-sm text-slate-700">{faq.answer}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
