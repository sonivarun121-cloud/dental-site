import { waUrl } from "@/data/clinic";

export function WhatsAppButton() {
  return (
    <a
      href={waUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-white shadow-glow transition-smooth hover:scale-105 hover:shadow-soft md:bottom-8 md:right-8"
    >
      <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
        <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.478-1.318.13-.343.187-.717.187-1.03 0-.43.115-.43-1.07-1.18z"/>
        <path d="M16.05 5C9.93 5 4.95 9.97 4.95 16.083c0 1.97.519 3.85 1.466 5.521L5 27l5.49-1.395a11.06 11.06 0 0 0 5.56 1.503c6.12 0 11.1-4.97 11.1-11.083S22.17 5 16.05 5zm0 20.32c-1.687 0-3.34-.452-4.79-1.305l-.343-.205-3.564.93.95-3.488-.225-.36a9.232 9.232 0 0 1-1.413-4.91c0-5.103 4.155-9.252 9.262-9.252 5.107 0 9.262 4.149 9.262 9.252 0 5.103-4.155 9.252-9.262 9.252z"/>
      </svg>
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
