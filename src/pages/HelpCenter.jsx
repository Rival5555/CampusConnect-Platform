import { HelpCircle, Shield, Calendar, Users, Mail } from 'lucide-react';

export default function HelpCenter() {
    const sections = [
        {
            title: "Getting Started",
            icon: Users,
            faqs: [
                {
                    q: "Do I need an account to browse events?",
                    a: "No. Event listings are public. Only administrators need an account to access event management."
                },
                {
                    q: "How do I get administrator access?",
                    a: "Administrator accounts are provisioned by the site owner. Contact support if you need access; public registration is not available."
                },
                {
                    q: "What if I cannot sign in?",
                    a: "Check your credentials and contact support if your administrator-provisioned account still cannot sign in."
                }
            ]
        },
        {
            title: "For Event Attendees",
            icon: Calendar,
            faqs: [
                {
                    q: "How do I RSVP?",
                    a: "The 'Going' and 'Interested' controls currently change only the card's local display. They are not saved or sent to event organizers."
                },
                {
                    q: "How do I find events?",
                    a: "Use the homepage search to find matching titles or descriptions, or select a category. Only upcoming events are listed."
                },
                {
                    q: "Is my data private?",
                    a: "Browsing does not require an account, and the app does not currently store RSVP responses. Event listings are public."
                },
                {
                    q: "How do I report a suspicious or 'fake' event?",
                    a: "Contact support using the email link in the footer and include the event title and your concern."
                }
            ]
        },
        {
            title: "For Event Organizers",
            icon: HelpCircle,
            faqs: [
                {
                    q: "How do I list a new event?",
                    a: "Sign in with an administrator account, choose 'Inject Data', complete the event form, and submit it to publish."
                },
                {
                    q: "How do I get a 'Verified Organization' badge?",
                    a: "Organization badges are not currently supported."
                },
                {
                    q: "Can I edit an event after it's published?",
                    a: "Editing is not currently supported. Administrators can delete an event and create a replacement."
                },
                {
                    q: "How do I see who has RSVP'd?",
                    a: "RSVP responses and attendance analytics are not currently collected."
                }
            ]
        },
        {
            title: "Safety & Community",
            icon: Shield,
            faqs: [
                {
                    q: "Reporting Harassment",
                    a: "If you experience misconduct connected to a listed event, contact support by email. The application does not currently provide comments or an in-app reporting system."
                },
                {
                    q: "Event Guidelines",
                    a: "All events must comply with local laws and university codes of conduct. We prohibit listings that promote illegal drugs, violence, hazing, or hate speech. See our Terms of Service for the full list of prohibited conduct."
                }
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 text-slate-900 sm:px-6 lg:px-8 dark:bg-slate-950 dark:text-slate-100">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="mb-4 text-4xl font-bold text-slate-900 dark:text-slate-100">How can we help?</h1>
                    <p className="text-lg text-slate-600 dark:text-slate-300">Browse common questions about using UniEvent.</p>
                </div>

                <div className="grid gap-8">
                    {sections.map((section, idx) => (
                        <div key={idx} className="overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                            <div className="flex items-center gap-3 border-b border-slate-50 bg-slate-50/50 p-6 dark:border-slate-800 dark:bg-slate-800/50">
                                <section.icon className="w-6 h-6 text-cyan-600" />
                                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">{section.title}</h2>
                            </div>
                            <div className="p-6 grid gap-6">
                                {section.faqs.map((faq, fIdx) => (
                                    <div key={fIdx} className="space-y-2">
                                        <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">{faq.q}</h3>
                                        <p className="leading-relaxed text-slate-600 dark:text-slate-300">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 rounded-xl border border-slate-100 bg-white p-8 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-slate-100">Still need support?</h3>
                    <p className="mb-6 text-slate-600 dark:text-slate-300">Our team is available to assist you with any other inquiries.</p>
                    <a href="mailto:hassanali93r@gmail.com" className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white font-medium rounded-lg hover:bg-cyan-500 transition-colors">
                        <Mail className="w-5 h-5" />
                        Contact Support
                    </a>
                </div>
            </div>
        </div>
    );
}
