"use client";

import { Dialog, Transition } from "@headlessui/react";
import { useRouter } from "next/navigation";
import { Fragment, useMemo, useState } from "react";

type Status = "idle" | "loading" | "success" | "error";

const initialState = {
  title: "",
  slug: "",
  description: "",
  price: "",
  currency: "USD",
  published: false,
};

export default function AdminProductForm() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<Status>("idle");

  const isValid = useMemo(() => {
    const priceNumber = Number.parseFloat(form.price);
    return (
      form.title.trim().length > 0 &&
      form.slug.trim().length > 0 &&
      !Number.isNaN(priceNumber) &&
      priceNumber > 0
    );
  }, [form.price, form.slug, form.title]);

  const closeModal = () => {
    setIsOpen(false);
  };

  const openModal = () => {
    setIsOpen(true);
    setStatus("idle");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isValid) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      const priceCents = Math.round(Number.parseFloat(form.price) * 100);

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          description: form.description,
          priceCents,
          currency: form.currency.toLowerCase(),
          published: form.published,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setForm(initialState);
      closeModal();
      router.refresh();
    } catch {
      setStatus("error");
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={openModal}
        className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        Create product
      </button>

      <Transition appear show={isOpen} as={Fragment}>
        <Dialog as="div" className="relative z-50" onClose={closeModal}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-slate-900/40" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-200"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-150"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title className="text-lg font-semibold text-slate-900">
                    Create product
                  </Dialog.Title>
                  <p className="mt-1 text-sm text-slate-600">
                    Add a new product to the catalog.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <label className="space-y-1 text-sm">
                        <span className="text-slate-700">Title</span>
                        <input
                          name="title"
                          value={form.title}
                          onChange={handleChange}
                          className="w-full rounded-md border border-slate-200 px-3 py-2"
                          placeholder="Course name"
                          required
                        />
                      </label>

                      <label className="space-y-1 text-sm">
                        <span className="text-slate-700">Slug</span>
                        <input
                          name="slug"
                          value={form.slug}
                          onChange={handleChange}
                          className="w-full rounded-md border border-slate-200 px-3 py-2"
                          placeholder="intro-to-typescript"
                          required
                        />
                      </label>
                    </div>

                    <label className="space-y-1 text-sm">
                      <span className="text-slate-700">Description</span>
                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        className="w-full rounded-md border border-slate-200 px-3 py-2"
                        rows={3}
                      />
                    </label>

                    <div className="grid gap-4 sm:grid-cols-3">
                      <label className="space-y-1 text-sm">
                        <span className="text-slate-700">Price</span>
                        <input
                          name="price"
                          value={form.price}
                          onChange={handleChange}
                          className="w-full rounded-md border border-slate-200 px-3 py-2"
                          placeholder="19.99"
                          type="number"
                          min="0"
                          step="0.01"
                          required
                        />
                      </label>

                      <label className="space-y-1 text-sm">
                        <span className="text-slate-700">Currency</span>
                        <select
                          name="currency"
                          value={form.currency}
                          onChange={handleChange}
                          className="w-full rounded-md border border-slate-200 px-3 py-2"
                        >
                          <option value="USD">USD</option>
                          <option value="EUR">EUR</option>
                          <option value="GBP">GBP</option>
                        </select>
                      </label>

                      <label className="flex items-center gap-2 text-sm text-slate-700">
                        <input
                          name="published"
                          type="checkbox"
                          checked={form.published}
                          onChange={handleChange}
                          className="h-4 w-4 rounded border-slate-300"
                        />
                        Published
                      </label>
                    </div>

                    {!isValid && status !== "idle" && (
                      <p className="text-sm text-red-600">
                        Please fill in title, slug, and a valid price.
                      </p>
                    )}

                    <div className="flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-md border border-slate-200 px-4 py-2 text-sm"
                      >
                        Cancel
                      </button>
                      <div className="flex items-center gap-3">
                        {status === "error" && (
                          <span className="text-sm text-red-600">
                            Failed to save.
                          </span>
                        )}
                        <button
                          type="submit"
                          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
                          disabled={status === "loading"}
                        >
                          {status === "loading" ? "Saving..." : "Save"}
                        </button>
                      </div>
                    </div>
                  </form>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </div>
  );
}
