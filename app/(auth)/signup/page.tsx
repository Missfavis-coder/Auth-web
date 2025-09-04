import { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import SignupPageClient from './page.client';

export const metadata: Metadata = {
  title: pageMetadata.signup.title,
  description: pageMetadata.signup.description,
};

export default SignupPageClient;