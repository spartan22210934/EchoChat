import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "../emails/emailTemplates.js";

export const sendWelcomeEmail = async (email, name, clientURL) => {
  try {
    const { data, error } = await resendClient.emails.send({
      from: `${sender.name} <${sender.email}>`,
      to: email,
      subject: "Welcome to Chatify! 🎉",
      html: createWelcomeEmailTemplate(name, clientURL),
    });

    if (error) {
      console.error("❌ Error sending welcome email:", error);
      throw new Error(error.message || "Failed to send welcome email");
    }

    console.log("✅ Welcome Email sent successfully:", data);
    return data;
  } catch (err) {
    console.error("❌ Exception while sending welcome email:", err);
    throw err;
  }
};
