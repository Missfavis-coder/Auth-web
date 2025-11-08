import { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import ResetPasswordPageClient from './page.client';

export const metadata: Metadata = {
  title: pageMetadata.resetPassword.title,
  description: pageMetadata.resetPassword.description,
};

export default function ResetPasswordPage() {
  return <ResetPasswordPageClient />;
}