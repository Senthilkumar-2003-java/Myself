import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import TechIcon from './TechIcon';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import ContactWithGlobe from '@/components/ui/contact-with-globe';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formError, setFormError] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const url = buildWhatsAppUrl(formData, personalInfo.phone);
      setFormError('');
      window.location.assign(url);
    } catch (error) {
      setFormError(error instanceof Error ? error.message : 'Unable to open WhatsApp.');
    }
  };

  return (
    <ContactWithGlobe
      id="contact"
      subtitle="LET'S CONNECT"
      title="Let's Build Something Amazing Together!"
      description="I am always open to new opportunities, interesting projects, and collaborations."
      contactLinks={[
        {
          icon: <Mail size={18} />,
          label: 'Email',
          value: personalInfo.email,
          href: `mailto:${personalInfo.email}`
        },
        {
          icon: <Phone size={18} />,
          label: 'Phone',
          value: personalInfo.phoneDisplay,
          href: `tel:${personalInfo.phone}`
        },
        {
          icon: <MapPin size={18} />,
          label: 'Location',
          value: personalInfo.location
        }
      ]}
      socialLinks={[
        {
          label: 'LinkedIn',
          value: 'Let’s Network',
          href: personalInfo.linkedinUrl,
          icon: <TechIcon name="linkedin" size={16} />
        },
        {
          label: 'GitHub',
          value: 'See My Work',
          href: personalInfo.githubUrl,
          icon: <TechIcon name="github" size={16} />
        }
      ]}
      formData={formData}
      formError={formError}
      onFormChange={handleChange}
      onFormSubmit={handleSubmit}
      submitLabel="Send via WhatsApp"
    />
  );
}
