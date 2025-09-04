import { Metadata } from 'next';
import { pageMetadata } from '@/lib/metadata';
import SigninPageClient from './page.client';

export const metadata: Metadata = {
  title: pageMetadata.signin.title,
  description: pageMetadata.signin.description,
};

export default SigninPageClient;