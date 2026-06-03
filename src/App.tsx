import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CARB_SWAP_DATABASE, MEAL_DB } from "./database";
import { SwapItem, DayPlan } from "./types";
import { MASTER_SHOPPING_LIST, RECIPE_DETAILS, ShoppingItem } from "./recipeBook";

const Icons = {
  Flame: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#D96B43]">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>
    </svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#C5A059]">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
    </svg>
  ),
  Check: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-[#4A5D4E]">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ),
  Clock: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#4A5D4E]">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  User: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[#EFECE1]">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  Trash: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-rose-700">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
      <line x1="10" y1="11" x2="10" y2="17"/>
      <line x1="14" y1="11" x2="14" y2="17"/>
    </svg>
  ),
  Leaf: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-[#4A5D4E]">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z"/>
      <path d="M9 22v-4h4"/>
    </svg>
  )
};

export default function App() {
  const [activeTab, setActiveTab] = useState<"carbswap" | "reset7">("carbswap");
  const [sugarSaved, setSugarSaved] = useState<number>(() => Number(localStorage.getItem("sugarSaved")) || 0);
  const [carbsSaved, setCarbsSaved] = useState<number>(() => Number(localStorage.getItem("carbsSaved")) || 0);
  const [selectedCraving, setSelectedCraving] = useState<SwapItem>(CARB_SWAP_DATABASE[0]);
  const [quizCompleted, setQuizCompleted] = useState<boolean>(() => localStorage.getItem("quizCompleted") === "true");
  const [weeklyPlan, setWeeklyPlan] = useState<DayPlan[] | null>(() => {
    const saved = localStorage.getItem("weeklyPlan");
    return saved ? JSON.parse(saved) : null;
  });
  const [activeDay, setActiveDay] = useState<number>(0);
  const [showAlert, setShowAlert] = useState<boolean>(false);
  const [alertText, setAlertText] = useState<string>("");

  const [showResetPlanModal, setShowResetPlanModal] = useState<boolean>(false);
  const [showResetSavingsModal, setShowResetSavingsModal] = useState<boolean>(false);

  const [subTab, setSubTab] = useState<"diario" | "compra" | "recetario">("diario");
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem("checkedIngredients");
    return saved ? JSON.parse(saved) : {};
  });
  const [expandedRecipeName, setExpandedRecipeName] = useState<string | null>(null);
  const [recipeSearch, setRecipeSearch] = useState<string>("");
  const [recipeCategoryFilter, setRecipeCategoryFilter] = useState<"todos" | "desayuno" | "almuerzo" | "merienda" | "cena">("todos");

  useEffect(() => {
    localStorage.setItem("checkedIngredients", JSON.stringify(checkedIngredients));
  }, [checkedIngredients]);

  useEffect(() => {
    localStorage.setItem("sugarSaved", sugarSaved.toString());
    localStorage.setItem("carbsSaved", carbsSaved.toString());
  }, [sugarSaved, carbsSaved]);

  useEffect(() => {
    localStorage.setItem("quizCompleted", quizCompleted.toString());
    if (weeklyPlan) {
      localStorage.setItem("weeklyPlan", JSON.stringify(weeklyPlan));
    } else {
      localStorage.removeItem("weeklyPlan");
    }
  }, [quizCompleted, weeklyPlan]);

  const handleEatAlternative = (sc: SwapItem) => {
    const sugarDiff = Number((sc.tradSugar - sc.altSugar).toFixed(1));
    const carbsDiff = Number((sc.tradCarbs - sc.altCarbs).toFixed(1));
    setSugarSaved(prev => Number((prev + sugarDiff).toFixed(1)));
    setCarbsSaved(prev => Number((prev + carbsDiff).toFixed(1)));

    setAlertText(`¡Logrado! Evitaste ${sugarDiff}g de azúcar y ${carbsDiff}g de carbohidratos.`);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  const generatePlan = () => {
    const days = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
    const plan = days.map((day, idx) => ({
      day,
      desayuno: MEAL_DB.desayunos[idx % MEAL_DB.desayunos.length],
      almuerzo: MEAL_DB.almuerzos[idx % MEAL_DB.almuerzos.length],
      merienda: MEAL_DB.meriendas[idx % MEAL_DB.meriendas.length],
      cena: MEAL_DB.cenas[idx % MEAL_DB.cenas.length]
    }));
    setWeeklyPlan(plan);
    setQuizCompleted(true);
  };

  const handleResetPlanConfirm = () => {
    setWeeklyPlan(null);
    setQuizCompleted(false);
    setActiveDay(0);
    setShowResetPlanModal(false);

    setAlertText("Plan de 7 días reiniciado.");
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2500);
  };

  const handleResetSavingsConfirm = () => {
    setSugarSaved(0);
    setCarbsSaved(0);
    setShowResetSavingsModal(false);

    setAlertText("Contadores de ahorro reiniciados a cero.");
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, 2500);
  };

  const handleResetPlan = () => {
    setShowResetPlanModal(true);
  };

  const handleResetSavings = () => {
    setShowResetSavingsModal(true);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F7F4EB] min-h-screen text-slate-800">
      {/* Toast Alert */}
      <AnimatePresence>
        {showAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-4 left-4 right-4 z-50 bg-[#4A5D4E] text-[#F7F4EB] p-3 rounded-xl shadow-lg border border-[#E3DEC3]/30 text-xs font-bold text-center flex items-center justify-center gap-2"
          >
            <Icons.Sparkles />
            <span>{alertText}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="bg-[#16222F] text-white px-5 py-4 flex items-center justify-between border-b border-[#C5A059]/30 shadow-md">
        <div className="flex items-center gap-2.5">
          <span className="text-2xl bg-[#202E3F] p-1.5 rounded-xl">🥑</span>
          <h1 className="serif-title text-base font-bold text-[#F7F4EB]">Low-Carb Life</h1>
        </div>
        <div className="w-8 h-8 rounded-full bg-[#202E3F] flex items-center justify-center relative group">
          <Icons.User />
        </div>
      </header>

      {/* Metrics Section */}
      <div className="p-4 bg-[#EFECE1] border-b border-[#E3DEC3] shadow-inner relative">
        <div className="grid grid-cols-2 gap-3">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white border border-[#E3DEC3] rounded-xl p-3 text-center shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#D96B43]/50" />
            <span className="block text-2xl font-black text-[#D96B43]">{sugarSaved}g</span>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Azúcar Evitado</span>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="bg-white border border-[#E3DEC3] rounded-xl p-3 text-center shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-1 right-2 w-2 h-2 rounded-full bg-[#4A5D4E]/50" />
            <span className="block text-2xl font-black text-[#4A5D4E]">{carbsSaved}g</span>
            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">Carbs Evitados</span>
          </motion.div>
        </div>

        {/* Subtle Reset Button */}
        {(sugarSaved > 0 || carbsSaved > 0) && (
          <div className="flex justify-end mt-2 animate-soft">
            <button
              id="reset-savings-btn"
              onClick={handleResetSavings}
              className="px-2.5 py-1 text-[9px] font-bold text-rose-700 hover:bg-rose-50 rounded-lg flex items-center gap-1.5 border border-rose-200/40 bg-white/50 transition-colors"
            >
              <Icons.Trash />
              <span>Reiniciar Ahorros</span>
            </button>
          </div>
        )}
      </div>

      {/* Navigation tabs */}
      <div className="px-4 pt-4">
        <div className="grid grid-cols-2 bg-[#EFECE1] p-1 rounded-2xl border border-[#E3DEC3]">
          <button
            id="tab-carbswap"
            onClick={() => setActiveTab("carbswap")}
            className={`py-3 text-xs font-black rounded-xl cursor-pointer animate-soft transition-all ${
              activeTab === "carbswap" ? "bg-[#4A5D4E] text-[#F7F4EB] shadow-sm" : "text-slate-600 hover:text-[#4A5D4E]"
            }`}
          >
            CarbSwap
          </button>
          <button
            id="tab-reset7"
            onClick={() => setActiveTab("reset7")}
            className={`py-3 text-xs font-black rounded-xl cursor-pointer animate-soft transition-all ${
              activeTab === "reset7" ? "bg-[#4A5D4E] text-[#F7F4EB] shadow-sm" : "text-slate-600 hover:text-[#4A5D4E]"
            }`}
          >
            Plan 7 Días
          </button>
        </div>
      </div>

      <main className="flex-1 p-4 space-y-4">
        <AnimatePresence mode="wait">
          {activeTab === "carbswap" ? (
            <motion.div
              key="carbswap"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E3DEC3] space-y-3">
                <div className="flex items-center gap-2">
                  <Icons.Leaf />
                  <h2 className="serif-title text-sm font-bold text-[#16222F]">Sustitutos Inteligentes</h2>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {CARB_SWAP_DATABASE.map(item => (
                    <button
                      id={`swap-item-${item.id}`}
                      key={item.id}
                      onClick={() => setSelectedCraving(item)}
                      className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1.5 animate-soft cursor-pointer transition-all ${
                        selectedCraving.id === item.id
                          ? "border-[#D96B43] bg-[#FBECE6] shadow-sm scale-102"
                          : "border-[#E3DEC3] bg-[#FAF8F5] hover:bg-[#FAF8F5]/80"
                      }`}
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-[10px] font-bold text-center leading-tight truncate w-full">
                        {item.craving}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {selectedCraving && (
                <motion.div
                  key={selectedCraving.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl p-4 shadow-md border border-[#C5A059]/30 space-y-4"
                >
                  <div className="border-b border-[#FAF6EE] pb-3 text-center">
                    <span className="text-[9px] font-black text-[#D96B43] uppercase tracking-widest">
                      Evita el antojo de: {selectedCraving.craving}
                    </span>
                    <h3 className="serif-title text-base font-extrabold text-[#16222F] mt-1">
                      {selectedCraving.alternative}
                    </h3>
                  </div>

                  {/* Stat comparison details */}
                  <div className="grid grid-cols-2 gap-3 bg-[#FAF6EE] p-3 rounded-xl border border-[#EFECE1]">
                    <div className="text-center border-r border-[#EFECE1] pr-2">
                      <span className="text-[9px] font-bold text-slate-500 block uppercase">Tradicional</span>
                      <span className="text-sm font-black text-rose-700 block">{selectedCraving.tradCarbs}g carbs</span>
                      <span className="text-[10px] text-slate-500 font-medium">{selectedCraving.tradSugar}g azúcar</span>
                    </div>
                    <div className="text-center pl-2">
                      <span className="text-[9px] font-bold text-[#4A5D4E] block uppercase">Alternativa Keto</span>
                      <span className="text-sm font-black text-[#4A5D4E] block">{selectedCraving.altCarbs}g carbs</span>
                      <span className="text-[10px] text-[#4A5D4E] font-medium">{selectedCraving.altSugar}g azúcar</span>
                    </div>
                  </div>

                  {/* Metadata line */}
                  <div className="flex items-center justify-between text-[11px] text-slate-600 font-semibold px-1">
                    <span className="flex items-center gap-1">
                      <Icons.Clock />
                      <span>{selectedCraving.time} de prep.</span>
                    </span>
                    <span className="text-[#C5A059] font-black uppercase text-[9px] tracking-wide">
                      ⚡ Ahorro neto: {selectedCraving.tradCarbs - selectedCraving.altCarbs}g carbs
                    </span>
                  </div>

                  {/* Ingredients */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black text-[#4A5D4E] uppercase tracking-widest">Ingredientes:</h4>
                    <div className="grid grid-cols-2 gap-y-1 gap-x-3 text-[11px] text-slate-700 bg-[#FAF8F5] p-2.5 rounded-xl border border-[#E3DEC3]/40">
                      {selectedCraving.ingredients.map((ing, i) => (
                        <div key={i} className="flex items-start gap-1">
                          <span className="text-[#C5A059]">•</span>
                          <span className="leading-tight">{ing}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Steps */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-black text-[#4A5D4E] uppercase tracking-widest">Procedimiento:</h4>
                    <ul className="text-[11px] space-y-1.5 text-slate-600 pl-1 leading-relaxed">
                      {selectedCraving.steps.map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="font-bold text-[#4A5D4E]">{i + 1}.</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#EFECE1]/50 border-l-4 border-[#C5A059] p-2.5 rounded-r-xl text-[10px] text-slate-600 italic leading-snug">
                    <span className="font-bold block text-[#C5A059] not-italic uppercase tracking-wide text-[8px] mb-0.5">Beneficio:</span>
                    {selectedCraving.benefit}
                  </div>

                  <button
                    id="save-alternative-btn"
                    onClick={() => handleEatAlternative(selectedCraving)}
                    className="w-full bg-[#4A5D4E] hover:bg-[#3D4D3F] active:scale-98 text-[#F7F4EB] py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Icons.Check />
                    <span>Registrar Ahorro</span>
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="reset7"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              {!quizCompleted || !weeklyPlan ? (
                <div className="bg-white rounded-2xl p-6 text-center space-y-4 border border-[#E3DEC3] shadow-sm">
                  <span className="text-4xl block">🗓️</span>
                  <h2 className="serif-title text-base font-bold text-[#16222F]">Generar Plan Semanal</h2>
                  <p className="text-[11px] text-slate-500 leading-relaxed max-w-xs mx-auto">
                    Crearemos un menú equilibrado para toda la semana estructurado con alimentos reales, altos en grasa saludable y proteínas, y muy bajos en carbohidratos.
                  </p>
                  <button
                    id="generate-plan-btn"
                    onClick={generatePlan}
                    className="w-full bg-[#4A5D4E] hover:bg-[#3D4D3F] text-[#F7F4EB] py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md transition-colors"
                  >
                    Comenzar Plan de 7 Días
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Subsection sub-tabs inside weekly plan */}
                  <div className="grid grid-cols-3 bg-[#EFECE1] p-1 rounded-xl border border-[#E3DEC3] gap-1">
                    <button
                      type="button"
                      id="subtab-diario"
                      onClick={() => setSubTab("diario")}
                      className={`py-2 text-[10px] font-black rounded-lg cursor-pointer transition-all ${
                        subTab === "diario"
                          ? "bg-[#4A5D4E] text-[#F7F4EB] shadow-xs"
                          : "text-slate-600 hover:text-[#4A5D4E]"
                      }`}
                    >
                      📅 Menú Diario
                    </button>
                    <button
                      type="button"
                      id="subtab-compra"
                      onClick={() => setSubTab("compra")}
                      className={`py-2 text-[10px] font-black rounded-lg cursor-pointer transition-all ${
                        subTab === "compra"
                          ? "bg-[#4A5D4E] text-[#F7F4EB] shadow-xs"
                          : "text-slate-600 hover:text-[#4A5D4E]"
                      }`}
                    >
                      🛒 Lista Compra
                    </button>
                    <button
                      type="button"
                      id="subtab-recetario"
                      onClick={() => setSubTab("recetario")}
                      className={`py-2 text-[10px] font-black rounded-lg cursor-pointer transition-all ${
                        subTab === "recetario"
                          ? "bg-[#4A5D4E] text-[#F7F4EB] shadow-xs"
                          : "text-slate-600 hover:text-[#4A5D4E]"
                      }`}
                    >
                      📖 Recetario
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {subTab === "diario" && (
                      <motion.div
                        key="diario"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="space-y-4"
                      >
                        {/* Day selection row */}
                        <div className="flex gap-1.5 overflow-x-auto no-scrollbar py-1 scroll-smooth snap-x snap-mandatory touch-pan-x whitespace-nowrap w-full">
                          {weeklyPlan.map((d, i) => {
                            const shortDay = 
                              d.day === "Lunes" ? "LUN" :
                              d.day === "Martes" ? "MAR" :
                              d.day === "Miércoles" ? "MIÉ" :
                              d.day === "Jueves" ? "JUE" :
                              d.day === "Viernes" ? "VIE" :
                              d.day === "Sábado" ? "SÁB" : "DOM";
                            return (
                              <button
                                id={`day-select-${i}`}
                                key={i}
                                onClick={() => setActiveDay(i)}
                                className={`px-3.5 py-2.5 rounded-xl text-[10px] font-black border cursor-pointer flex-shrink-0 snap-start transition-all ${
                                  activeDay === i
                                    ? "bg-[#4A5D4E] text-[#F7F4EB] border-[#4A5D4E] shadow-sm scale-102"
                                    : "bg-white text-slate-600 border-[#E3DEC3] hover:bg-slate-50"
                                }`}
                              >
                                {shortDay}
                              </button>
                            );
                          })}
                        </div>

                        {/* Day meal view */}
                        <motion.div
                          key={activeDay}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-white rounded-2xl p-4 shadow-md border border-[#C5A059]/30 space-y-4"
                        >
                          <div className="flex items-center justify-between border-b border-[#FAF6EE] pb-2.5">
                            <h4 className="serif-title font-bold text-base text-[#16222F]">Menú del {weeklyPlan[activeDay].day}</h4>
                            <span className="text-[9px] font-bold text-[#4A5D4E] bg-[#4A5D4E]/10 px-2 py-0.5 rounded-full uppercase tracking-wide">
                              Real Food
                            </span>
                          </div>

                          <div className="space-y-3">
                            {(["desayuno", "almuerzo", "merienda", "cena"] as const).map(mealKey => {
                              const mealData = weeklyPlan[activeDay][mealKey];
                              const mealEmoji = 
                                mealKey === "desayuno" ? "🍳" : 
                                mealKey === "almuerzo" ? "🥩" : 
                                mealKey === "merienda" ? "🥜" : "🐟";
                              return (
                                <div key={mealKey} className="p-3 bg-[#F9F6F0] hover:bg-[#F2ECE0] rounded-xl border border-[#EFECE1] transition-colors">
                                  <div className="flex items-center justify-between mb-1">
                                    <span className="text-[8px] font-black uppercase text-[#8C6D3A] tracking-wider">
                                      {mealEmoji} {mealKey}
                                    </span>
                                    <div className="flex gap-1">
                                      {mealData.tags.map((tag, tIdx) => (
                                        <span key={tIdx} className="text-[7px] font-bold bg-[#EFECE1] text-slate-600 px-1 py-0.2 rounded-md">
                                          {tag}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  <h5 className="text-xs font-black text-slate-800 leading-snug">{mealData.name}</h5>
                                  <p className="text-[10px] text-slate-500 mt-0.5 leading-snug font-medium">{mealData.desc}</p>
                                </div>
                              );
                            })}
                          </div>

                          {/* Reset Button */}
                          <div className="pt-2 border-t border-[#FAF6EE] flex justify-between items-center text-[10px] text-slate-500">
                            <span>¿Deseas empezar de cero?</span>
                            <button
                              id="reset-plan-btn"
                              onClick={handleResetPlan}
                              className="px-3 py-1.5 text-[10px] font-bold text-rose-700 hover:bg-rose-50 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Icons.Trash />
                              <span>Reiniciar Plan</span>
                            </button>
                          </div>
                        </motion.div>
                      </motion.div>
                    )}

                    {subTab === "compra" && (
                      <motion.div
                        key="compra"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="space-y-4"
                      >
                        {/* Progress Checklist Bar */}
                        {(() => {
                          const totalCount = MASTER_SHOPPING_LIST.length;
                          const checkedCount = MASTER_SHOPPING_LIST.filter(item => checkedIngredients[item.id]).length;
                          const checkedPercentage = Math.round((checkedCount / totalCount) * 100) || 0;

                          const handleToggleAll = (checkedState: boolean) => {
                            const up: Record<string, boolean> = {};
                            if (checkedState) {
                              MASTER_SHOPPING_LIST.forEach(item => {
                                up[item.id] = true;
                              });
                            }
                            setCheckedIngredients(up);
                          };

                          return (
                            <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E3DEC3] space-y-3">
                              <div className="flex items-center justify-between text-[11px] font-black text-slate-700">
                                <span className="flex items-center gap-1">📋 Progreso Compra</span>
                                <span className="text-[#4A5D4E]">{checkedCount} de {totalCount} ({checkedPercentage}%)</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-[#E3DEC3]/30">
                                <div className="bg-[#4A5D4E] h-full transition-all duration-300" style={{ width: `${checkedPercentage}%` }} />
                              </div>
                              <div className="flex gap-2 justify-end text-[9px] pt-1">
                                <button
                                  type="button"
                                  onClick={() => handleToggleAll(true)}
                                  className="px-2.5 py-1 font-bold text-[#4A5D4E] bg-slate-50 hover:bg-[#4A5D4E]/10 rounded-md border border-[#E3DEC3] transition-colors cursor-pointer"
                                >
                                  Marcar Todo
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleAll(false)}
                                  className="px-2.5 py-1 font-bold text-rose-700 bg-slate-50 hover:bg-rose-50 rounded-md border border-rose-200/40 transition-colors cursor-pointer"
                                >
                                  Limpiar Todo
                                </button>
                              </div>
                            </div>
                          );
                        })()}

                        {/* Ingredients by Category */}
                        {([
                          { key: "proteínas" as const, label: "Carnes, Pescados y Huevos 🥩" },
                          { key: "verduras" as const, label: "Vegetales y Hortalizas 🥦" },
                          { key: "lácteos" as const, label: "Lácteos y Grasas Saludables 🧀" },
                          { key: "frutos secos" as const, label: "Semillas y Frutos Secos 🥜" },
                          { key: "básicos" as const, label: "Despensa y Harinas Keto 🍞" },
                          { key: "extras" as const, label: "Snacks, Endulzantes y Condimentos 🍫" }
                        ]).map(cat => {
                          const catItems = MASTER_SHOPPING_LIST.filter(item => item.category === cat.key);
                          return (
                            <div key={cat.key} className="bg-white rounded-2xl p-4 border border-[#C5A059]/30 shadow-xs space-y-2">
                              <h5 className="font-bold text-[11px] text-[#8C6D3A] uppercase tracking-wide border-b border-[#FAF6EE] pb-1.5">{cat.label}</h5>
                              <div className="space-y-1 pt-1">
                                {catItems.map(item => {
                                  const isChecked = !!checkedIngredients[item.id];
                                  return (
                                    <button
                                      type="button"
                                      key={item.id}
                                      onClick={() => {
                                        setCheckedIngredients(prev => ({
                                          ...prev,
                                          [item.id]: !prev[item.id]
                                        }));
                                      }}
                                      className="w-full text-left flex items-center justify-between p-2 rounded-xl text-xs bg-[#FAF8F5] border border-transparent hover:border-[#E3DEC3]/40 transition-all cursor-pointer group"
                                    >
                                      <div className="flex items-center gap-2.5 min-w-0 pr-2">
                                        <div className={`w-4.5 h-4.5 rounded-md border flex items-center justify-center transition-all ${
                                          isChecked ? "bg-[#4A5D4E] border-[#4A5D4E]" : "border-slate-300 bg-white group-hover:border-slate-400"
                                        }`}>
                                          {isChecked && (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#F7F4EB" strokeWidth="4">
                                              <polyline points="20 6 9 17 4 12"/>
                                            </svg>
                                          )}
                                        </div>
                                        <span className={`leading-tight truncate ${isChecked ? "line-through text-slate-400 font-normal" : "text-slate-700 font-semibold"}`}>
                                          {item.name}
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}

                        {/* Reset Plan shortcut link */}
                        <div className="bg-white rounded-2xl p-4 text-center border border-[#E3DEC3] text-[10px] text-slate-500 flex justify-between items-center">
                          <span>¿Prefieres reiniciar el plan de 7 días?</span>
                          <button
                            id="reset-plan-compra"
                            onClick={handleResetPlan}
                            className="px-2.5 py-1 font-bold text-rose-700 hover:bg-rose-50 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <Icons.Trash />
                            <span>Reiniciar Plan</span>
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {subTab === "recetario" && (
                      <motion.div
                        key="recetario"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="space-y-4"
                      >
                        {/* Search and category filter box */}
                        <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E3DEC3] space-y-3">
                          <div className="relative">
                            <span className="absolute left-3 top-2.5 text-xs text-slate-400">🔍</span>
                            <input
                              type="text"
                              placeholder="Buscar receta por nombre o ingrediente..."
                              value={recipeSearch}
                              onChange={(e) => setRecipeSearch(e.target.value)}
                              className="w-full pl-8 pr-4 py-2 rounded-xl border border-[#E3DEC3] bg-[#FAF8F5] text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#4A5D4E] transition-all"
                            />
                          </div>
                          {/* Segment filters */}
                          <div className="flex flex-wrap gap-1.5 w-full">
                            {([
                              { key: "todos", label: "Todas" },
                              { key: "desayuno", label: "Desayunos 🍳" },
                              { key: "almuerzo", label: "Almuerzos 🥩" },
                              { key: "merienda", label: "Meriendas 🥜" },
                              { key: "cena", label: "Cenas 🐟" }
                            ] as const).map(tab => (
                              <button
                                type="button"
                                key={tab.key}
                                onClick={() => setRecipeCategoryFilter(tab.key)}
                                className={`px-3 py-1.5 rounded-lg text-[9.5px] font-black border cursor-pointer flex-shrink-0 transition-all ${
                                  recipeCategoryFilter === tab.key
                                    ? "bg-[#4A5D4E] text-[#F7F4EB] border-[#4A5D4E]"
                                    : "bg-[#FAF8F5] text-slate-600 border-[#E3DEC3] hover:bg-slate-50"
                                }`}
                              >
                                {tab.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Recipes Cards list */}
                        {(() => {
                          const list = [
                            ...MEAL_DB.desayunos.map(m => ({ ...m, category: "desayuno" as const })),
                            ...MEAL_DB.almuerzos.map(m => ({ ...m, category: "almuerzo" as const })),
                            ...MEAL_DB.meriendas.map(m => ({ ...m, category: "merienda" as const })),
                            ...MEAL_DB.cenas.map(m => ({ ...m, category: "cena" as const }))
                          ];

                          const filtered = list.filter(item => {
                            if (recipeCategoryFilter !== "todos" && item.category !== recipeCategoryFilter) {
                              return false;
                            }
                            if (!recipeSearch.trim()) return true;

                            const query = recipeSearch.toLowerCase();
                            const details = RECIPE_DETAILS[item.name];
                            const ingredientsMatch = details?.ingredients.some(ing => ing.toLowerCase().includes(query));
                            const tagsMatch = item.tags.some(t => t.toLowerCase().includes(query));

                            return (
                              item.name.toLowerCase().includes(query) ||
                              item.desc.toLowerCase().includes(query) ||
                              tagsMatch ||
                              (ingredientsMatch ?? false)
                            );
                          });

                          if (filtered.length === 0) {
                            return (
                              <div className="bg-white rounded-2xl p-6 text-center border border-[#E3DEC3] text-slate-400">
                                <span className="text-2xl block mb-1">🤔</span>
                                <p className="text-xs font-semibold">No se encontraron recetas con tu búsqueda.</p>
                              </div>
                            );
                          }

                          return (
                            <div className="space-y-3">
                              {filtered.map(recipe => {
                                const isExpanded = expandedRecipeName === recipe.name;
                                const details = RECIPE_DETAILS[recipe.name];
                                const mealEmoji = 
                                  recipe.category === "desayuno" ? "🍳" : 
                                  recipe.category === "almuerzo" ? "🥩" : 
                                  recipe.category === "merienda" ? "🥜" : "🐟";

                                return (
                                  <div key={recipe.name} className="bg-white rounded-2xl border border-[#E3DEC3]/60 shadow-xs overflow-hidden transition-all duration-200">
                                    <button
                                      type="button"
                                      onClick={() => setExpandedRecipeName(isExpanded ? null : recipe.name)}
                                      className="w-full text-left p-3.5 flex items-start justify-between gap-3 bg-[#FAF8F5] cursor-pointer"
                                    >
                                      <div className="min-w-0 flex-1">
                                        <span className="text-[8px] font-black uppercase text-[#8C6D3A] tracking-wider block mb-0.5">
                                          {mealEmoji} {recipe.category}
                                        </span>
                                        <h5 className="text-xs font-black text-slate-800 leading-snug">{recipe.name}</h5>
                                        <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">{recipe.desc}</p>
                                        
                                        <div className="flex flex-wrap gap-1 mt-2">
                                          {recipe.tags.map((tag, tIdx) => (
                                            <span key={tIdx} className="text-[7.5px] font-black bg-[#EFECE1] text-slate-600 px-1.5 py-0.2 rounded-md">
                                              {tag}
                                            </span>
                                          ))}
                                          {details && (
                                            <span className="text-[7.5px] font-bold bg-[#EFECE1] text-[#4A5D4E] px-1.5 py-0.2 rounded-md flex items-center gap-0.5 ml-auto">
                                              🕒 {details.time}
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                      <div className="flex-shrink-0 pt-3 text-slate-400">
                                        <svg
                                          xmlns="http://www.w3.org/2000/svg"
                                          width="14"
                                          height="14"
                                          viewBox="0 0 24 24"
                                          fill="none"
                                          stroke="currentColor"
                                          strokeWidth="2.5"
                                          className={`transform transition-transform duration-200 ${isExpanded ? "rotate-180 text-[#4A5D4E]" : ""}`}
                                        >
                                          <polyline points="6 9 12 15 18 9"/>
                                        </svg>
                                      </div>
                                    </button>

                                    <AnimatePresence initial={false}>
                                      {isExpanded && (
                                        <motion.div
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{ height: "auto", opacity: 1 }}
                                          exit={{ height: 0, opacity: 0 }}
                                          transition={{ duration: 0.2 }}
                                          className="overflow-hidden bg-white border-t border-[#E3DEC3]/30"
                                        >
                                          <div className="p-4 space-y-4 text-xs">
                                            {details ? (
                                              <>
                                                {/* Ingredients */}
                                                <div className="space-y-2">
                                                  <h6 className="text-[10px] font-black text-[#4A5D4E] uppercase tracking-widest">Ingredientes clave:</h6>
                                                  <div className="grid grid-cols-1 gap-1.5 text-[11px] text-slate-700 bg-[#FAF8F5] p-3 rounded-xl border border-[#E3DEC3]/30">
                                                    {details.ingredients.map((ing, i) => (
                                                      <div key={i} className="flex items-center gap-2">
                                                        <span className="text-[#C5A059] font-black">•</span>
                                                        <span>{ing}</span>
                                                      </div>
                                                    ))}
                                                  </div>
                                                </div>

                                                {/* Steps */}
                                                <div className="space-y-2">
                                                  <h6 className="text-[10px] font-black text-[#4A5D4E] uppercase tracking-widest">Paso a paso:</h6>
                                                  <div className="space-y-2.5 pl-1 leading-relaxed text-[11px] text-slate-600">
                                                    {details.steps.map((step, i) => (
                                                      <div key={i} className="flex gap-2">
                                                        <span className="font-bold text-[#4A5D4E]">{i + 1}.</span>
                                                        <span className="flex-1">{step}</span>
                                                      </div>
                                                    ))}
                                                  </div>
                                                </div>
                                              </>
                                            ) : (
                                              <p className="text-slate-400 italic text-center">Detalles no disponibles.</p>
                                            )}
                                          </div>
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })()}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="mt-auto px-5 py-6 bg-[#16222F] text-slate-400 text-center border-t border-[#C5A059]/20">
        <p className="text-[10px] font-bold text-[#C5A059] uppercase tracking-widest">Low-Carb Life Hub</p>
        <p className="text-[9px] text-[#EFECE1]/50 mt-1">© 2026 Todos los derechos reservados.</p>
      </footer>

      {/* Custom Confirmation Modal: Reset 7-Day Plan */}
      <AnimatePresence>
        {showResetPlanModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#16222F]/85 backdrop-blur-xs flex items-center justify-center p-5 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#F7F4EB] rounded-3xl p-6 w-full max-w-[310px] shadow-2xl border border-[#C5A059]/30 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mx-auto text-rose-700 text-xl font-bold">
                ⚠️
              </div>
              <div className="space-y-1">
                <h3 className="serif-title text-base font-bold text-[#16222F]">¿Reiniciar Plan?</h3>
                <p className="text-[11.5px] text-slate-500 leading-relaxed">
                  Se borrará completamente tu plan actual de 7 días y podrás generar uno nuevo. Esta acción no se puede deshacer.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetPlanModal(false)}
                  className="px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleResetPlanConfirm}
                  className="px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider bg-rose-700 text-white hover:bg-rose-800 transition-colors cursor-pointer"
                >
                  Reiniciar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Confirmation Modal: Reset Metrics Savings */}
      <AnimatePresence>
        {showResetSavingsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#16222F]/85 backdrop-blur-xs flex items-center justify-center p-5 z-50"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#F7F4EB] rounded-3xl p-6 w-full max-w-[310px] shadow-2xl border border-[#C5A059]/30 text-center space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-rose-50 flex items-center justify-center mx-auto text-rose-700 text-xl font-bold">
                ⚠️
              </div>
              <div className="space-y-1">
                <h3 className="serif-title text-base font-bold text-[#16222F]">¿Reiniciar Ahorros?</h3>
                <p className="text-[11.5px] text-slate-500 leading-relaxed">
                  Tus contadores de azúcar y carbohidratos evitados volverán a cero. ¿Deseas continuar?
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowResetSavingsModal(false)}
                  className="px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleResetSavingsConfirm}
                  className="px-4 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-wider bg-rose-700 text-white hover:bg-rose-800 transition-colors cursor-pointer"
                >
                  Reiniciar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
