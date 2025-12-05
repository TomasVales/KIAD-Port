import { useState } from "react";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { useLanguage } from "../../context/LanguageContext";
import emailjs from '@emailjs/browser';


function Contact() {
    const { t } = useLanguage();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState({});

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = t('nameRequired') || 'Name is required';
        }
        
        if (!formData.email.trim()) {
            newErrors.email = t('emailRequired') || 'Email is required';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = t('emailInvalid') || 'Invalid email address';
        }
        
        if (!formData.message.trim()) {
            newErrors.message = t('messageRequired') || 'Message is required';
        } else if (formData.message.trim().length < 10) {
            newErrors.message = t('messageTooShort') || 'Message must be at least 10 characters';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_SERVICE_ID,
                import.meta.env.VITE_TEMPLATE_ID,
                e.target,
                import.meta.env.VITE_PUBLIC_KEY
            );
            toast.success(t('successMessage'));
            setFormData({ name: "", email: "", message: "" });
            setErrors({});
        } catch (error) {
            toast.error(t('errorMessage'));
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            id="contact"
            className="min-h-screen flex items-center justify-center py-20 bg-gradient-to-b from-gray-950 to-black"
        >
            <div className="flex flex-col md:flex-row gap-10 w-full max-w-6xl px-6 md:px-20">
                <div className="flex-1 flex items-center justify-center md:justify-start text-center md:text-left">
                    <div className="flex flex-col items-center md:items-start justify-start">
                        <h2 className="text-white text-3xl md:text-4xl font-bold">
                            {t('contactUs')}
                        </h2>
                        <p className="text-white/70 mt-4 text-[14px] md:text-lg max-w-md">
                            {t('completeTheForm')}
                        </p>
                        <p className="text-white/70 mt-4 text-[14px] md:text-lg max-w-md">
                            Email: <a href="mailto:info@kiad.dev" target='_blank' rel="noopener noreferrer" className="hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 rounded">info@kiad.dev</a>
                        </p>
                        <p className="text-white/70 mt-4 text-[14px] md:text-lg max-w-md">
                            Tel: <a href="https://api.whatsapp.com/send?phone=5491140466488" target='_blank' rel="noopener noreferrer" className="hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 rounded">+54 9 11 4046-6488</a>
                        </p>
                    </div>
                </div>

                <div className="flex-1 border-white/[0.2] border rounded-2xl p-10">
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="relative">
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                className={`w-full bg-white/5 border rounded px-4 py-3 text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 ${
                                    errors.name ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-blue-500 focus:ring-blue-500'
                                }`}
                                placeholder={t('name')}
                                onChange={(e) => {
                                    setFormData({ ...formData, name: e.target.value });
                                    if (errors.name) setErrors({ ...errors, name: '' });
                                }}
                                aria-invalid={errors.name ? 'true' : 'false'}
                                aria-describedby={errors.name ? 'name-error' : undefined}
                            />
                            {errors.name && (
                                <p id="name-error" className="text-red-500 text-sm mt-1">{errors.name}</p>
                            )}
                        </div>

                        <div className="relative">
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                className={`w-full bg-white/5 border rounded px-4 py-3 text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 ${
                                    errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-blue-500 focus:ring-blue-500'
                                }`}
                                placeholder={t('example')}
                                onChange={(e) => {
                                    setFormData({ ...formData, email: e.target.value });
                                    if (errors.email) setErrors({ ...errors, email: '' });
                                }}
                                aria-invalid={errors.email ? 'true' : 'false'}
                                aria-describedby={errors.email ? 'email-error' : undefined}
                            />
                            {errors.email && (
                                <p id="email-error" className="text-red-500 text-sm mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="relative">
                            <textarea
                                id="message"
                                name="message"
                                required
                                rows={5}
                                value={formData.message}
                                className={`w-full bg-white/5 border rounded px-4 py-3 text-white transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-950 resize-none ${
                                    errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-white/10 focus:border-blue-500 focus:ring-blue-500'
                                }`}
                                placeholder={t('message')}
                                onChange={(e) => {
                                    setFormData({ ...formData, message: e.target.value });
                                    if (errors.message) setErrors({ ...errors, message: '' });
                                }}
                                aria-invalid={errors.message ? 'true' : 'false'}
                                aria-describedby={errors.message ? 'message-error' : undefined}
                            />
                            {errors.message && (
                                <p id="message-error" className="text-red-500 text-sm mt-1">{errors.message}</p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-white text-black font-semibold py-3 px-6 rounded-full transition relative overflow-hidden hover:bg-gray-300 hover:scale-105 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-950 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    {t('sending') || 'Enviando...'}
                                </span>
                            ) : (
                                t('send')
                            )}
                        </button>
                    </form>
                </div>
            </div>
            <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="dark"
            transition={Bounce}
            />
        </section>
    );
};

export default Contact