import { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ForgotPasswordPageClient from './page.client';

export const metadata: Metadata = {
  title: pageMetadata.forgotPassword.title,
  description: pageMetadata.forgotPassword.description,
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordPageClient />;
}
