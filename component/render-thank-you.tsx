'use client'
import dynamic from "next/dynamic";

const ThankYouCard = dynamic(
      () => import('@/component/thank-you'),
      { ssr: false } // Prevents server-side rendering
    );

export default function RenderThankYou(){
    return<>
    <ThankYouCard/>
    </>
}