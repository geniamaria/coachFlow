"use client";

import Link from "next/link";
import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  CalendarDays,
  Dumbbell,
  TrendingUp,
  Target,
  CreditCard,
  Menu,
  X,
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Clientes", href: "/clients", icon: Users },
  { label: "Agenda", href: "/schedule", icon: CalendarDays },
  { label: "Planos de Treino", href: "/training", icon: Dumbbell },
  { label: "Desempenho", href: "/progress", icon: TrendingUp },
  { label: "Metas", href: "/goals", icon: Target },
  { label: "Pagamentos", href: "/payments", icon: CreditCard },
];

export default function DashboardSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b bg-white px-4 md:hidden">
        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-700 hover:bg-gray-100"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <span className="text-lg font-bold text-green-600">CoachFlow</span>
        <div className="h-10 w-10 rounded-full bg-green-600 text-center text-sm font-semibold leading-10 text-white">
          MG
        </div>
      </div>

      {/* Overlay (mobile) */}
      {open && (
        <button
          type="button"
          aria-label="Fechar menu"
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r bg-white transition-transform duration-200 md:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* LOGO */}
        <div className="flex h-20 items-center justify-between border-b px-6">
          <div>
            <h1 className="text-xl font-bold text-green-600">CoachFlow</h1>
            <p className="text-xs text-gray-500">Personal Trainer</p>
          </div>
          <button
            type="button"
            aria-label="Fechar menu"
            className="rounded-md p-2 text-gray-500 hover:bg-gray-100 md:hidden"
            onClick={() => setOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        {/* MENU */}
        <nav className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu
          </p>

          <div className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-green-50 hover:text-green-600"
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* PERFIL */}
        <div className="border-t p-4">
          <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 font-semibold text-white">
              MG
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Maria Genia</p>
              <p className="text-xs text-gray-500">Personal Trainer</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
