import { NavLink, Route, Routes } from "react-router-dom";
import { LunchPetPage } from "./pages/LunchPetPage";
import { SettingsPage } from "./pages/SettingsPage";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f2fbf5] text-zinc-950">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-5">
        <NavLink to="/" className="text-lg font-black tracking-normal">
          Daemonpets
        </NavLink>
        <nav className="flex gap-2 text-sm font-semibold">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 ${isActive ? "bg-zinc-950 text-white" : "text-zinc-700 hover:bg-white"}`
            }
          >
            Pet
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `rounded-md px-3 py-2 ${isActive ? "bg-zinc-950 text-white" : "text-zinc-700 hover:bg-white"}`
            }
          >
            Settings
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-4xl px-5 pb-10">
        <Routes>
          <Route path="/" element={<LunchPetPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  );
}
