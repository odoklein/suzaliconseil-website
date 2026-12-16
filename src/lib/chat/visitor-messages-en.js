/**
 * Textes que le serveur du chat envoie au visiteur (erreurs et messages système,
 * src/lib/chat/visitor.js), traduits pour les pages anglaises. Le serveur reste en
 * français (l'équipe lit les mêmes messages dans l'admin) ; la bulle de chat les
 * affiche en anglais sur /en. Un test vérifie que chaque texte du serveur est ici.
 */
const EN = {
  "Chat indisponible.": "Chat unavailable.",
  "Conversation introuvable.": "Conversation not found.",
  "Trop de conversations ouvertes. Réessayez plus tard.": "Too many open conversations. Please try again later.",
  "Message vide.": "Empty message.",
  "Vous envoyez beaucoup de messages : patientez quelques minutes.":
    "You are sending a lot of messages: please wait a few minutes.",
  "Adresse email invalide.": "Invalid email address.",
  "Trop de tentatives. Réessayez plus tard.": "Too many attempts. Please try again later.",
  "Demande déjà envoyée.": "Request already sent.",
  "Notre assistant est momentanément indisponible. Votre message a bien été transmis à l'équipe Suzali : laissez votre email ici pour être recontacté, ou écrivez-nous à contact@suzaliconseil.com.":
    "Our assistant is temporarily unavailable. Your message has been passed on to the Suzali team: leave your email here to be contacted, or write to us at contact@suzaliconseil.com.",
  "Un conseiller Suzali a été prévenu et vous répondra ici. En attendant, l'assistant reste disponible. Si vous devez partir, laissez votre email : la réponse vous sera envoyée.":
    "A Suzali advisor has been notified and will reply here. In the meantime, the assistant is still available. If you have to leave, leave your email: the reply will be sent to you.",
};

/** Texte du serveur dans la langue de la page ; inchangé en français ou s'il n'est pas connu. */
export function toVisitorLanguage(text, locale) {
  return locale === "en" ? EN[text] ?? text : text;
}
