import RenderThankYou from "@/component/render-thank-you";
import { generateFlightInterestEmail } from "@/email-templates/interest-confirmed";
import { sendHTMLEmail } from "@/helpers/sendEmail";
import { redirect } from "next/navigation";


export default async function Home({searchParams}:{searchParams: Promise<{first_name: string, last_name: string, email: string}>}) {
  const { first_name, last_name, email } = await searchParams;
  
  if (first_name && last_name && email) {
   const res = await sendHTMLEmail({
  from: process.env.SENDER || "admin@skytrekballoon.ng",
  to: process.env.RECEIVER || "support@skytrekballoon.ng",
  subject: "Flight Interest declared",
  html: generateFlightInterestEmail(first_name, last_name, email)
}) 
 if (res.success) {
  redirect('/')
 }

  }
  return <RenderThankYou/>
}
