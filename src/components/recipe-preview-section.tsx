import { useState } from "react";
import { Clock, ShieldCheck, Sparkles, ChefHat, Check } from "lucide-react";

const OFFICIAL_RECIPES = [
  {
    chapter: "Capítulo 1 — Desayuno",
    title: "Panqueque de Avena con Canela",
    prepTime: "10 minutos • 1 porción (2 panqueques medianos)",
    gi: "Bajo Índice Glucémico",
    icon: "🥞",
    color: "from-amber-500/10 to-orange-500/5 border-amber-200",
    badgeBg: "bg-amber-100 text-amber-900 border-amber-300",
    ingredients: [
      "1 huevo entero",
      "2 cucharadas de avena en copos finos (o salvado de avena)",
      "1/2 plátano (banana) pequeño maduro bien machacado",
      "1/2 cucharadita de canela en polvo (más una pizca para espolvorear)",
      "1 cucharadita de aceite de coco o aceite suave para engrasar",
    ],
    steps: [
      "En un plato hondo, machaca muy bien el medio plátano con un tenedor hasta formar un puré homogéneo.",
      "Agrega el huevo y bate con el tenedor hasta integrar. Incorpora la avena y la canela, y mezcla hasta obtener una masa cremosa (si queda muy espesa, añade 1 cucharada de agua).",
      "Calienta una sartén antiadherente pequeña a fuego bien bajo y engrasa con el aceite de coco usando una servilleta de papel.",
      "Vierte la mitad de la masa formando un disco mediano, tapa la sartén y cocina de 2 a 3 minutos, hasta que aparezcan burbujitas en la superficie y los bordes estén firmes.",
      "Voltea con cuidado usando una espátula y dora el otro lado durante 1 minuto. Repite con el resto de la masa y sirve con canela espolvoreada por encima.",
    ],
    tip: "El plátano maduro y la canela aportan dulzor natural sin necesidad de azúcar. Usar solo medio plátano mantiene la carga glucémica bajo control.",
  },
  {
    chapter: "Capítulo 2 — Platos Principales",
    title: "Costillitas Magras de Cerdo al Horno con Pimentón y Limón",
    prepTime: "1 hora y 15 minutos • 4 porciones",
    gi: "Sin Azúcar / Proteína Magra",
    icon: "🍖",
    color: "from-rose-500/10 to-red-500/5 border-rose-200",
    badgeBg: "bg-rose-100 text-rose-900 border-rose-300",
    ingredients: [
      "700 g de costilla de cerdo bien limpia (pide en la carnicería que retiren el exceso de grasa externa)",
      "Jugo de 1 limón grande y 3 dientes de ajo machacados",
      "1 cucharada de pimentón ahumado y 1 cucharadita de orégano",
      "1 cucharada de mostaza sin azúcar y 1 cucharada de aceite de oliva",
      "1/2 taza de agua caliente, sal y pimienta negra al gusto",
    ],
    steps: [
      "En un recipiente pequeño, mezcla el jugo de limón, el ajo, el pimentón ahumado, el orégano, la mostaza, el aceite de oliva, sal y pimienta hasta formar una pasta homogénea.",
      "Frota este adobo por toda la costilla y deja marinar en el refrigerador al menos 30 minutos.",
      "Precalienta el horno a 190 °C. Coloca la costilla en una bandeja con los huesos hacia abajo, vierte la media taza de agua en el fondo de la fuente y cubre muy bien con papel aluminio.",
      "Hornea tapada durante 50 minutos (así la carne queda muy tierna y casi se desprende del hueso).",
      "Retira el papel aluminio, sube el horno a 220 °C y hornea de 15 a 20 minutos más hasta que se dore bonito por fuera. Sirve con ensalada de repollo o col salteada.",
    ],
    tip: "El pimentón ahumado y la mostaza dan ese sabor irresistible a parrilla sin necesidad de salsa barbacoa comercial (que suele estar cargada de azúcar).",
  },
  {
    chapter: "Capítulo 6 — Postres y Dulces Seguros",
    title: "Pudín de Chía con Leche de Almendras y Frutos Rojos",
    prepTime: "5 minutos (+ 4 horas de refrigeración) • 2 porciones",
    gi: "Rico en Fibra y Omega-3 / Sin Almidones",
    icon: "🫐",
    color: "from-purple-500/10 to-indigo-500/5 border-purple-200",
    badgeBg: "bg-purple-100 text-purple-900 border-purple-300",
    ingredients: [
      "3 cucharadas colmadas de semillas de chía",
      "1 taza (240 ml) de leche de almendras sin azúcar (o leche descremada)",
      "1/2 cucharadita de esencia de vainilla, 1 pizca de canela y endulzante al gusto",
      "1/2 taza de frutos rojos frescos (fresas picadas, moras o arándanos) para servir",
    ],
    steps: [
      "En un tazón o jarra, mezcla la leche de almendras, la vainilla, la canela y el endulzante.",
      "Agrega las semillas de chía y revuelve con energía durante 30 segundos. Espera 5 minutos y vuelve a revolver para deshacer cualquier grumo en el fondo.",
      "Reparte en 2 copas, tapa y refrigera al menos 4 horas (o toda la noche) hasta que tome consistencia firme y cremosa.",
      "Sirve frío coronado con los frutos rojos frescos.",
    ],
    tip: "Postre ligero, sin almidones y riquísimo en fibra soluble y omega-3 que apoyan el control de la glucemia y del colesterol.",
  },
  {
    chapter: "Capítulo 7 — Bebidas y Jugos Funcionales",
    title: "Cappuccino Casero Cremoso sin Azúcar",
    prepTime: "5 minutos • 1 taza grande",
    gi: "Sin Azúcar / Bajo Impacto Glucémico",
    icon: "☕",
    color: "from-emerald-500/10 to-teal-500/5 border-emerald-200",
    badgeBg: "bg-emerald-100 text-emerald-900 border-emerald-300",
    ingredients: [
      "150 ml de leche descremada o bebida vegetal sin azúcar caliente",
      "80 ml de café fuerte recién colado (o 1 cucharadita de café soluble 100 % café disuelta en agua caliente)",
      "1 cucharadita de cacao en polvo 100 %",
      "1/2 cucharadita de canela en polvo",
      "Endulzante al gusto (opcional)",
    ],
    steps: [
      "Coloca el cacao en polvo, la canela y el endulzante (si decides usarlo) en una taza grande y mezcla bien con el café caliente hasta disolver por completo.",
      "Cómo espumar la leche en casa: Coloca la leche bien caliente en un frasco de vidrio con tapa (llenando solo hasta la mitad), cierra firmemente y agita con energía durante 20 segundos —o usa un pequeño espumador eléctrico— hasta formar abundante espuma.",
      "Vierte la leche espumada suavemente sobre el café, corona con una pizca de canela y sirve de inmediato.",
    ],
    tip: "Los polvos de cappuccino listos del supermercado suelen tener azúcar como primer ingrediente; prepararlo al momento toma 5 minutos y mantiene tu glucemia protegida.",
  },
];

export function RecipePreviewSection() {
  const [activeTab, setActiveTab] = useState(0);
  const recipe = OFFICIAL_RECIPES[activeTab];

  return (
    <section className="bg-white px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint px-4 py-1.5 text-xs font-black uppercase tracking-wide text-brand-dark">
            <Sparkles size={16} className="text-brand" /> Recetas Reales Incluidas en el Libro
          </span>
          <h2 className="mt-4 font-display text-2xl font-black text-foreground sm:text-4xl">
            Vistazo Exclusivo a las Recetas del E-book
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm font-semibold text-brand-dark sm:text-base">
            Cada una de las 250 recetas viene organizada con ingredientes sencillos, preparación rápida y consejos nutricionales.
          </p>
        </div>

        {/* Selector de Recetas */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {OFFICIAL_RECIPES.map((r, i) => (
            <button
              key={r.title}
              type="button"
              onClick={() => setActiveTab(i)}
              className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-black transition-all ${
                activeTab === i
                  ? "bg-brand text-white shadow-md scale-105"
                  : "bg-surface text-foreground border border-border hover:bg-mint/40"
              }`}
            >
              <span className="text-base">{r.icon}</span>
              <span>{r.title}</span>
            </button>
          ))}
        </div>

        {/* Card Detallada de Receta */}
        <div className={`mt-8 rounded-3xl border-2 bg-gradient-to-b ${recipe.color} p-6 sm:p-8 shadow-xl transition-all duration-300`}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-5">
            <div className="flex items-center gap-3">
              <span className="text-4xl sm:text-5xl">{recipe.icon}</span>
              <div>
                <span className={`inline-block rounded-full border px-3 py-0.5 text-[11px] font-black uppercase tracking-wide ${recipe.badgeBg}`}>
                  {recipe.chapter}
                </span>
                <h3 className="mt-1 font-display text-xl font-black text-foreground sm:text-2xl">
                  {recipe.title}
                </h3>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-muted-foreground">
              <span className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 shadow-2xs">
                <Clock size={15} className="text-brand" /> {recipe.prepTime}
              </span>
              <span className="flex items-center gap-1.5 rounded-lg border border-border bg-white px-3 py-1.5 shadow-2xs">
                <ShieldCheck size={15} className="text-emerald-600" /> {recipe.gi}
              </span>
            </div>
          </div>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            {/* Ingredientes */}
            <div className="rounded-2xl border border-border/70 bg-white/90 p-5 shadow-xs">
              <h4 className="flex items-center gap-2 font-display text-base font-black text-foreground">
                <ChefHat size={18} className="text-brand" /> Ingredientes Fácilmente Accesibles:
              </h4>
              <ul className="mt-3.5 space-y-2">
                {recipe.ingredients.map((ing) => (
                  <li key={ing} className="flex items-start gap-2 text-xs font-bold text-brand-dark sm:text-sm">
                    <Check size={16} className="mt-0.5 shrink-0 text-brand stroke-[3]" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pasos y Consejo */}
            <div className="flex flex-col justify-between space-y-4">
              <div className="rounded-2xl border border-border/70 bg-white/90 p-5 shadow-xs">
                <h4 className="font-display text-base font-black text-foreground mb-3">
                  Paso a Paso Rápido:
                </h4>
                <ol className="space-y-2 text-xs font-semibold text-brand-dark sm:text-sm">
                  {recipe.steps.map((step, idx) => (
                    <li key={step} className="flex gap-2">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint font-black text-[11px] text-brand-dark">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Consejo Nutricional */}
              <div className="rounded-2xl border border-brand/30 bg-mint/50 p-4 text-xs font-bold text-brand-dark">
                💡 <span className="font-black text-foreground">Consejo de Salud:</span> {recipe.tip}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-mint/40 border border-brand/20 p-4 text-center text-xs font-bold text-brand-dark sm:text-sm max-w-2xl mx-auto shadow-sm">
          ✨ ¡Esto es solo una muestra! El e-book incluye <span className="font-extrabold text-brand-dark underline">250 recetas completas divididas en 7 capítulos</span> por solo <span className="font-black text-brand">$5.90 USD</span>.
        </div>
      </div>
    </section>
  );
}
