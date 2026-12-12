import { ShieldCheck } from 'lucide-react';
import { ModulePreviewPage } from '../../../components/shared/ModulePreviewPage';

// Layout preview only. Authentication is implemented in separately approved Phase 2.
export function AccountPreviewPage() {
  return <ModulePreviewPage title="Account & security" Icon={ShieldCheck} description="Owner-only sign-in and authenticator verification will be connected before this workspace can manage real content." />;
}
