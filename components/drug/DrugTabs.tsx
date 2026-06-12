"use client";

import { useState } from "react";
import type { Drug } from "@/lib/mockDrugs";
import ProspectusTab from "./tabs/ProspectusTab";
import IndicationsTab from "./tabs/IndicationsTab";
import ContraindicationsTab from "./tabs/ContraindicationsTab";
import SideEffectsTab from "./tabs/SideEffectsTab";
import DosageTab from "./tabs/DosageTab";
import IngredientsTab from "./tabs/IngredientsTab";

const TABS = [
  { id: "prospectus", label: "Genel Bilgi", icon: "M9 12h6m-3-3v6m-7 4h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { id: "indications", label: "Endikasyonlar", icon: "M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" },
  { id: "contraindications", label: "Kontrendikasyonlar", icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" },
  { id: "sideeffects", label: "Yan Etkiler", icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" },
  { id: "dosage", label: "Doz & Kullanım", icon: "M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2zm-7 3v6l4 2" },
  { id: "ingredients", label: "Bileşenler", icon: "M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" },
] as const;

type TabId = typeof TABS[number]["id"];

export default function DrugTabs({ drug }: { drug: Drug }) {
  const [active, setActive] = useState<TabId>("prospectus");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Tab bar */}
      <div
        className="flex overflow-x-auto gap-1 p-1 rounded-2xl mb-8 scrollbar-hide"
        style={{
          background: "var(--surface-card)",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow-card)",
        }}
      >
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-150 flex-shrink-0"
              style={
                isActive
                  ? {
                      background: "var(--navy)",
                      color: "white",
                      boxShadow: "0 2px 8px rgba(11,79,108,0.3)",
                    }
                  : {
                      color: "var(--text-secondary)",
                      background: "transparent",
                    }
              }
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={tab.icon} />
              </svg>
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <div>
        {active === "prospectus" && <ProspectusTab drug={drug} />}
        {active === "indications" && <IndicationsTab drug={drug} />}
        {active === "contraindications" && <ContraindicationsTab drug={drug} />}
        {active === "sideeffects" && <SideEffectsTab drug={drug} />}
        {active === "dosage" && <DosageTab drug={drug} />}
        {active === "ingredients" && <IngredientsTab drug={drug} />}
      </div>
    </div>
  );
}
