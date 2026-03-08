import { revalidatePath } from "next/cache";

export default function ContactPage() {

  async function handleContact(formData: FormData) {
    "use server";

    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    console.log("Contact Form Submission:");
    console.log({ name, email, message });

    revalidatePath("/contact");
  }

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <form action={handleContact} className="space-y-4">

        <div>
          <label className="block font-medium">Name</label>
          <input
            type="text"
            name="name"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Message</label>
          <textarea
            name="message"
            required
            className="w-full border p-2 rounded"
            rows={4}
          ></textarea>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Send Message
        </button>

      </form>
    </main>
  );
}