"use server";

import { db } from "@/lib/db";
import { contacts } from "@/db/schema";
import { sendMail } from "@/lib/mail";
import { escapeHtml } from "@/lib/email-templates";

// Messages shown in the form; the email to the team stays in French.
const MESSAGES = {
  fr: {
    required: "Veuillez remplir tous les champs obligatoires.",
    phone: "Veuillez indiquer un numéro de téléphone valide.",
    success: "Message envoyé avec succès !",
    failed: "Une erreur est survenue. Veuillez réessayer.",
  },
  en: {
    required: "Please fill in all required fields.",
    phone: "Please enter a valid phone number.",
    success: "Message sent successfully!",
    failed: "An error occurred. Please try again.",
  },
};

const ENGLISH_SITE_LINE = "Message envoyé depuis la version anglaise du site";

export async function submitContact(formData) {
  const fromEnglishSite = formData.get("locale") === "en";
  const t = fromEnglishSite ? MESSAGES.en : MESSAGES.fr;
  const fullName = formData.get("fullName");
  const email = formData.get("email");
  const subject = formData.get("subject");
  const message = formData.get("message");
  const phone = String(formData.get("phone") || "").trim();

  if (!fullName || !email || !message || !phone) {
    return {
      success: false,
      error: t.required,
    };
  }

  // 8 to 15 digits, with optional +, spaces, dots, dashes or brackets.
  const phoneDigits = phone.replace(/\D/g, "");
  if (!/^[+\d\s().-]+$/.test(phone) || phoneDigits.length < 8 || phoneDigits.length > 15) {
    return {
      success: false,
      error: t.phone,
    };
  }

  try {
    await db.insert(contacts).values({
      fullName,
      email,
      subject,
      // The contacts table has no phone column yet: the number is kept at the
      // top of the message so the admin inbox shows it.
      message: `Téléphone : ${phone}\n\n${message}`,
    });

    const to = process.env.CONTACT_TO || process.env.SMTP_USER;
    if (to) {
      try {
        await sendMail({
          to,
          replyTo: email,
          subject: subject ? `[Contact] ${subject}` : `[Contact] Message de ${fullName}`,
          text: `${fromEnglishSite ? `${ENGLISH_SITE_LINE}\n\n` : ""}Nom: ${fullName}\nTéléphone: ${phone}\nEmail: ${email}\nSujet: ${subject || "-"}\n\nMessage:\n${message}`,
          html: `${fromEnglishSite ? `<p><em>${ENGLISH_SITE_LINE}</em></p>` : ""}<p><strong>Nom:</strong> ${escapeHtml(fullName)}</p><p><strong>Téléphone:</strong> <a href="tel:${escapeHtml(phone.replace(/[^+\d]/g, ""))}">${escapeHtml(phone)}</a></p><p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p><p><strong>Sujet:</strong> ${escapeHtml(subject || "-")}</p><p><strong>Message:</strong></p><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
        });
      } catch (mailError) {
        console.error("Failed to send contact notification email:", mailError);
      }
    }
    return { success: true, message: t.success };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      error: t.failed,
    };
  }
}
