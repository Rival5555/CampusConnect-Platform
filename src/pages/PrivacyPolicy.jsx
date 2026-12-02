export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 dark:bg-slate-950">
            <div className="mx-auto max-w-3xl rounded-lg bg-white p-8 shadow-lg dark:bg-slate-900">
                <h1 className="mb-6 border-b border-slate-200 pb-4 text-3xl font-bold text-slate-900 dark:border-slate-700 dark:text-slate-100">Privacy Policy</h1>

                <div className="space-y-6 text-slate-600 dark:text-slate-300">
                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-slate-800 dark:text-slate-100">Data Collection</h2>
                        <p className="leading-relaxed">
                            Browsing event listings does not require an account. Administrator sign-in is handled by Firebase Authentication; this application does not collect names, university affiliations, or student-verification data.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-slate-800 dark:text-slate-100">Information Usage</h2>
                        <p className="leading-relaxed">
                            Event listings are stored in Cloud Firestore and poster images in Firebase Storage. Event listings are public. The 'Going' and 'Interested' controls are local-only and their responses are not stored or shared.
                        </p>
                    </section>

                    <section>
                        <h2 className="mb-3 text-xl font-semibold text-slate-800 dark:text-slate-100">Contact Us</h2>
                        <p className="leading-relaxed">
                            If you have any questions about our privacy practices, please contact us at <a href="mailto:hassanali93r@gmail.com" className="text-cyan-600 hover:underline">hassanali93r@gmail.com</a>.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
