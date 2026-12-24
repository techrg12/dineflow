import { Suspense } from "react";
import { connection } from "next/server";
import Button from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import LoginForm from "@/components/admin/LoginForm";
import SettingsForm from "@/components/admin/SettingsForm";
import DishForm from "@/components/admin/DishForm";
import BookingList from "@/components/admin/BookingList";
import MessageList from "@/components/admin/MessageList";
import { isLoggedIn, isPasswordReady } from "@/lib/auth";
import { getUpcomingBookings, getMessages } from "@/lib/bookings";
import { db } from "@/lib/db";
import { getMenu, getSettings } from "@/lib/content";
import { logout } from "./actions";

export const metadata = {
  title: "Admin",
  robots: { index: false }, // Google search mein ye page na aaye
};

export default function AdminPage() {
  return (
    <section className="py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-5 md:px-12">
        {/* Login check har visit par hota hai, isliye wo hissa Suspense ke andar hai */}
        <Suspense fallback={<p className="text-body-md text-muted">Loading…</p>}>
          <AdminContent />
        </Suspense>
      </div>
    </section>
  );
}

async function AdminContent() {
  await connection(); // build ke waqt nahi, har visit par password check karo

  if (!(await isLoggedIn())) {
    if (isPasswordReady()) return <LoginForm />;

    // Wajah sirf server ke logs mein, visitors ko setup ki baat nahi dikhani
    console.error("Admin login band hai: ADMIN_PASSWORD set karo (kam se kam 12 characters). Dekho README.md");
    return <p className="text-center text-body-lg text-muted">This page is not available right now.</p>;
  }

  const menu = await getMenu();
  const settings = await getSettings();
  const bookings = db ? await getUpcomingBookings() : [];
  const messages = db ? await getMessages() : [];
  // Dropdown ke liye sirf id aur naam chahiye
  const categories = menu.map((c) => ({ id: c.id, label: c.label }));

  return (
    <div className="flex flex-col gap-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <Eyebrow>Admin</Eyebrow>
          <h1 className="font-display text-display-md font-medium">Manage your site</h1>
        </div>
        <form action={logout}>
          <Button variant="outline" type="submit">Log out</Button>
        </form>
      </div>

      {!db && (
        <p className="border border-error text-error rounded p-4 text-body-md">
          The database is not connected. Online booking, the contact form and photo upload are off until it is.
        </p>
      )}

      <div className="flex flex-col gap-6">
        <h2 className="font-display text-headline-lg">Upcoming bookings</h2>
        <BookingList bookings={bookings} />
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="font-display text-headline-lg">Messages</h2>
        <MessageList messages={messages} />
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="font-display text-headline-lg">Restaurant settings</h2>
        <SettingsForm settings={settings} />
      </div>

      <div className="flex flex-col gap-8">
        <h2 className="font-display text-headline-lg">Menu</h2>
        {menu.map((category) => (
          <div key={category.id} className="flex flex-col gap-3">
            <h3 className="text-label-lg font-bold uppercase tracking-widest text-primary">{category.label}</h3>
            {/* <details> browser ka apna open/close box hai, iske liye JavaScript nahi chahiye */}
            {category.dishes.map((dish) => (
              <details key={dish.id} className="bg-surface-low border border-outline-variant rounded">
                <summary className="cursor-pointer px-5 py-4">
                  <span className="font-display text-headline-sm ml-1">{dish.name}</span>
                  <span className="font-mono text-body-sm text-primary ml-3">{dish.price}</span>
                </summary>
                <div className="px-5 pb-6 pt-2">
                  <DishForm dish={dish} categoryId={category.id} categories={categories} />
                </div>
              </details>
            ))}
            <details className="border border-dashed border-outline rounded">
              <summary className="cursor-pointer px-5 py-4 font-bold text-primary">Add a dish to {category.label}</summary>
              <div className="px-5 pb-6 pt-2">
                <DishForm categoryId={category.id} categories={categories} />
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}
