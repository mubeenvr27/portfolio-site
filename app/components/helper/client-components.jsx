// app/components/helper/client-components.jsx
'use client';
import { GoogleTagManager } from '@next/third-parties/google';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function ClientComponents() {
  return (
    <>
      <ToastContainer />
      <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM || ''} />
    </>
  );
}