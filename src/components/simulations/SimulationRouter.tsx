import { SimulationId } from '../../types';
import { HowInternetWorksSim } from './HowInternetWorksSim';
import { PasswordWorkshopSim } from './PasswordWorkshopSim';
import { AccountPortalSim } from './AccountPortalSim';
import { EmailSimulatorSim } from './EmailSimulatorSim';
import { MessagingCompareSim } from './MessagingCompareSim';
import { UrlBreakdownAndDnsSim } from './UrlBreakdownAndDnsSim';
import { UrlDetectiveSim } from './UrlDetectiveSim';
import { BrowserPracticeSim } from './BrowserPracticeSim';
import { SmartphoneSim } from './SmartphoneSim';
import { SearchVsAiSim } from './SearchVsAiSim';
import { CloudStorageSim } from './CloudStorageSim';
import { SpotTheScamSim } from './SpotTheScamSim';
import { SocialMediaSim } from './SocialMediaSim';
import { FileManagerSim } from './FileManagerSim';
import { OnlineCheckoutSim } from './OnlineCheckoutSim';
import { TroubleshootingSim } from './TroubleshootingSim';

interface SimulationRouterProps {
  id: SimulationId;
  onComplete?: () => void;
}

export function SimulationRouter({ id, onComplete }: SimulationRouterProps) {
  switch (id) {
    case 'how-internet-works':
      return <HowInternetWorksSim onComplete={onComplete} />;
    case 'password-workshop':
      return <PasswordWorkshopSim onComplete={onComplete} />;
    case 'account-portal':
      return <AccountPortalSim onComplete={onComplete} />;
    case 'email-simulator':
      return <EmailSimulatorSim onComplete={onComplete} />;
    case 'messaging-compare':
      return <MessagingCompareSim onComplete={onComplete} />;
    case 'url-breakdown-dns':
      return <UrlBreakdownAndDnsSim onComplete={onComplete} />;
    case 'url-detective':
      return <UrlDetectiveSim onComplete={onComplete} />;
    case 'browser-practice':
      return <BrowserPracticeSim onComplete={onComplete} />;
    case 'browser-challenge':
      return <BrowserPracticeSim onComplete={onComplete} challengeMode />;
    case 'smartphone-simulator':
      return <SmartphoneSim onComplete={onComplete} />;
    case 'search-vs-ai':
      return <SearchVsAiSim onComplete={onComplete} />;
    case 'cloud-storage':
      return <CloudStorageSim onComplete={onComplete} />;
    case 'spot-the-scam':
      return <SpotTheScamSim onComplete={onComplete} />;
    case 'social-media-check':
      return <SocialMediaSim onComplete={onComplete} />;
    case 'file-manager':
      return <FileManagerSim onComplete={onComplete} />;
    case 'online-checkout':
      return <OnlineCheckoutSim onComplete={onComplete} />;
    case 'troubleshooting-challenge':
      return <TroubleshootingSim onComplete={onComplete} />;
    default:
      return null;
  }
}
