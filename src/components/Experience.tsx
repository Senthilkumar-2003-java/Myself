import { experienceData } from '../data/portfolioData';
import { TaxiingJetSteps } from '@/components/ui/taxiing-jet-steps';

export default function Experience() {
  return (
    <TaxiingJetSteps
      id="experience"
      label="Work Experience"
      titleLine1="My Career"
      titleLine2="Journey &"
      titleAccent="Growth."
      accentColor="#FF4D29"
      steps={experienceData}
    />
  );
}
