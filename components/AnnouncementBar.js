import Link from "next/link";
import { announcement } from "@/lib/site";

// Sabse upar patli patti: koi special event ya khabar
export default function AnnouncementBar() {
  if (!announcement) return null;
  return (
    <div className="bg-charcoal text-sand-beige text-body-sm">
      <div className="max-w-7xl mx-auto px-5 md:px-12 pt-2 lg:py-2 flex flex-wrap items-center justify-center gap-x-3 text-center">
        <span>{announcement.text}</span>
        <Link href={announcement.href} className="py-3 -mt-1 lg:py-0 lg:mt-0 font-bold text-primary-container underline underline-offset-4 hover:text-warm-ivory">
          {announcement.linkLabel}
        </Link>
      </div>
    </div>
  );
}
