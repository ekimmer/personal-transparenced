// SettingsContent.jsx
export default function SettingsContent({ active }) {
  return (
    <div className="p-6">
      {active === "profile" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Profile Settings</h3>
          <p className="text-sm text-gray-600">
            Update your profile information, email, and password.
          </p>
        </section>
      )}
      {active === "notifications" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Notifications</h3>
          <p className="text-sm text-gray-600">
            Manage your email and in-app notification preferences.
          </p>
        </section>
      )}
      {active === "billing" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Billing</h3>
          <p className="text-sm text-gray-600">
            View your invoices and manage subscription plans.
          </p>
        </section>
      )}
      {active === "system" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">System Settings</h3>
          <p className="text-sm text-gray-600">
            Manage system-wide admin preferences.
          </p>
        </section>
      )}
      {active === "availability" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Availability</h3>
          <p className="text-sm text-gray-600">
            Configure your weekly schedule and sync calendars.
          </p>
        </section>
      )}
      {active === "payments" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Payment Details</h3>
          <p className="text-sm text-gray-600">
            Set up payout methods and view payment history.
          </p>
        </section>
      )}
      {active === "learning" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Learning Preferences</h3>
          <p className="text-sm text-gray-600">
            Students can set goals and learning style preferences.
          </p>
        </section>
      )}
      {active === "help" && (
        <section>
          <h3 className="text-lg font-semibold mb-2">Help & Support</h3>
          <p className="text-sm text-gray-600">
            Find FAQs or contact support for assistance.
          </p>
        </section>
      )}
    </div>
  )
}
