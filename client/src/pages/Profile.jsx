import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { getAuthUser } from '../services/authService';

export default function Profile() {
  const user = getAuthUser();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar />

      {/* MAIN WRAPPER */}
      <main className="flex-1 pt-20 lg:pt-24">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:py-16">

          {/* HEADER */}
          <div className="mb-10 rounded-4xl bg-white p-8 lg:p-10 shadow-xl border border-slate-200 hover:shadow-2xl transition">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Profile
                </p>
                <h1 className="mt-3 text-3xl lg:text-4xl font-bold text-slate-900">
                  Your account details
                </h1>
                <p className="mt-4 max-w-2xl text-slate-500">
                  Keep your account info up to date and review your service profile.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 hover:bg-slate-100 transition">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
                  Membership
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">
                  {user?.role === 'vendor' ? 'Vendor' : 'User'} account
                </p>
              </div>

            </div>
          </div>

          {/* GRID */}
          <div className="grid gap-8 lg:grid-cols-3">

            {/* LEFT */}
            <section className="rounded-4xl bg-white p-6 lg:p-8 shadow-xl border border-slate-200 lg:col-span-2 hover:shadow-2xl transition">
              <h2 className="text-2xl font-semibold text-slate-900 mb-6">
                Personal Information
              </h2>

              <div className="space-y-4 text-slate-700">

                <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5 hover:bg-slate-100 transition">
                  <span className="font-semibold">Full name</span>
                  <span>{user?.fullName || 'Not available'}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5 hover:bg-slate-100 transition">
                  <span className="font-semibold">Email</span>
                  <span className="break-all">{user?.email || 'Not available'}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5 hover:bg-slate-100 transition">
                  <span className="font-semibold">Role</span>
                  <span>{user?.role || 'User'}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-3xl bg-slate-50 p-5 hover:bg-slate-100 transition">
                  <span className="font-semibold">Joined</span>
                  <span>
                    {user?.createdAt
                      ? new Date(user.createdAt).toLocaleDateString()
                      : 'N/A'}
                  </span>
                </div>

              </div>
            </section>

            {/* RIGHT */}
            <aside className="rounded-4xl bg-white p-6 lg:p-8 shadow-xl border border-slate-200 hover:shadow-2xl transition">
              <h3 className="text-xl font-semibold text-slate-900 mb-6">
                Account tips
              </h3>

              <ul className="space-y-4 text-slate-600">

                <li className="rounded-3xl bg-slate-50 p-4 hover:bg-slate-100 transition">
                  <p className="font-semibold text-slate-900">Update your email</p>
                  <p className="text-sm">Use a real address so vendors can contact you faster.</p>
                </li>

                <li className="rounded-3xl bg-slate-50 p-4 hover:bg-slate-100 transition">
                  <p className="font-semibold text-slate-900">Manage requests</p>
                  <p className="text-sm">Mark jobs complete in your dashboard once they finish.</p>
                </li>

                <li className="rounded-3xl bg-slate-50 p-4 hover:bg-slate-100 transition">
                  <p className="font-semibold text-slate-900">Secure payment</p>
                  <p className="text-sm">Never share payment details outside the vendor chat.</p>
                </li>

              </ul>
            </aside>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}