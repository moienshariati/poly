import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const { language, t, isRTL } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert(
      language === 'fa'
        ? 'پیام شما با موفقیت ارسال شد. به زودی با شما تماس خواهیم گرفت.'
        : 'Your message has been sent successfully. We will contact you soon.'
    );
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: t('phoneNumber'),
      value: '+1 (555) 123-4567',
      link: 'tel:+15551234567',
    },
    {
      icon: Mail,
      title: t('emailAddress'),
      value: 'info@polymertech.com',
      link: 'mailto:info@polymertech.com',
    },
    {
      icon: MapPin,
      title: t('address'),
      value:
        language === 'fa'
          ? 'تهران، خیابان ولیعصر، مجتمع صنعتی، طبقه 5'
          : '123 Industrial Park, Tech District, Tehran',
      link: '#',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="text-center mb-16">
          <h1 className="text-gray-900 mb-4">{t('getInTouch')}</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {language === 'fa'
              ? 'ما آماده پاسخگویی به سوالات شما هستیم. لطفاً از طریق فرم زیر یا اطلاعات تماس با ما در ارتباط باشید.'
              : 'We are ready to answer your questions. Please contact us through the form below or our contact information.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Information Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
                  <info.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">{info.title}</h3>
                <a
                  href={info.link}
                  className="text-gray-700 hover:text-blue-600 transition-colors block"
                >
                  {info.value}
                </a>
              </div>
            ))}

            {/* WhatsApp CTA */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
              <h3 className="mb-2">
                {language === 'fa' ? 'تماس سریع از طریق واتساپ' : 'Quick Contact via WhatsApp'}
              </h3>
              <p className="text-sm text-green-50 mb-4">
                {language === 'fa'
                  ? 'برای دریافت مشاوره سریع با ما در واتساپ در ارتباط باشید'
                  : 'Contact us on WhatsApp for quick consultation'}
              </p>
              <a
                href="https://wa.me/15551234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 bg-white text-green-600 rounded-lg hover:bg-green-50 transition-colors"
              >
                {language === 'fa' ? 'شروع گفتگو' : 'Start Chat'}
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h2 className="text-gray-900 mb-6">
                {language === 'fa' ? 'فرم تماس' : 'Contact Form'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 mb-2">
                      {t('yourName')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition-colors"
                      dir={isRTL ? 'rtl' : 'ltr'}
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 mb-2">
                      {t('yourEmail')} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition-colors"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    {t('subject')} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition-colors"
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    {t('message')} <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition-colors resize-none"
                    dir={isRTL ? 'rtl' : 'ltr'}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  {t('sendMessage')}
                </button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="mt-8 bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="aspect-[21/9] bg-gray-100 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100 opacity-50" />
                <div className="relative text-center p-8">
                  <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-700">
                    {language === 'fa'
                      ? 'نقشه Google Map در اینجا قرار می‌گیرد'
                      : 'Google Map embed placeholder'}
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'fa'
                      ? 'برای نمایش نقشه، کد Google Map را اضافه کنید'
                      : 'Add your Google Map embed code here'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
