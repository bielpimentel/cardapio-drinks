(() => {
  const filtersContainer = document.getElementById("base-filters");
  const drinksGrid = document.getElementById("drinks-grid");
  const resultsCount = document.getElementById("results-count");
  const emptyState = document.getElementById("empty-state");
  const searchInput = document.getElementById("search-input");
  const clearSearchBtn = document.getElementById("clear-search");

  let activeBase = "Todos";
  let searchQuery = "";

  const flavorStyles = {
    Cítrico: "bg-lime-400/10 text-lime-300 border-lime-400/20",
    Doce: "bg-rose-400/10 text-rose-300 border-rose-400/20",
    Amargo: "bg-amber-400/10 text-amber-300 border-amber-400/20",
    Refrescante: "bg-sky-400/10 text-sky-300 border-sky-400/20",
    Frutado: "bg-orange-400/10 text-orange-300 border-orange-400/20",
    Herbal: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
    Picante: "bg-red-400/10 text-red-300 border-red-400/20",
    Cremoso: "bg-yellow-300/10 text-yellow-200 border-yellow-300/20",
    Tropical: "bg-teal-400/10 text-teal-300 border-teal-400/20",
    Equilibrado: "bg-violet-400/10 text-violet-300 border-violet-400/20",
    Aromático: "bg-fuchsia-400/10 text-fuchsia-300 border-fuchsia-400/20",
    Intenso: "bg-stone-300/10 text-stone-200 border-stone-300/25",
  };

  function getFlavorBadgeClass(flavor) {
    return (
      flavorStyles[flavor] || "bg-white/[0.06] text-stone-300 border-white/10"
    );
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  function normalizeText(text) {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function getUniqueBases() {
    const bases = new Set(drinks.map((drink) => drink.baseAlcoolica));
    return ["Todos", ...Array.from(bases)];
  }

  function getFilteredDrinks() {
    const normalizedQuery = normalizeText(searchQuery.trim());

    return drinks.filter((drink) => {
      const matchesBase =
        activeBase === "Todos" || drink.baseAlcoolica === activeBase;

      if (!matchesBase) return false;
      if (!normalizedQuery) return true;

      const searchableContent = normalizeText(
        [
          drink.nome,
          drink.baseAlcoolica,
          drink.descricao,
          ...drink.perfilSabor,
          ...drink.ingredientes,
        ].join(" ")
      );

      return searchableContent.includes(normalizedQuery);
    });
  }

  function renderFilters() {
    const bases = getUniqueBases();
    filtersContainer.innerHTML = "";

    bases.forEach((base) => {
      const count =
        base === "Todos"
          ? drinks.length
          : drinks.filter((d) => d.baseAlcoolica === base).length;

      const isActive = activeBase === base;
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-pressed", String(isActive));
      button.className = isActive
        ? "shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-[#E2C290] text-stone-950 shadow-[0_0_20px_-4px_rgba(226,194,144,0.35)] transition-all cursor-pointer"
        : "shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-white/[0.04] text-stone-300 border border-white/10 hover:border-[#E2C290]/40 hover:text-stone-100 hover:bg-white/[0.07] transition-all cursor-pointer";

      button.innerHTML = `
        <span>${escapeHtml(base)}</span>
        <span class="text-xs px-1.5 py-0.5 rounded-full ${
          isActive
            ? "bg-stone-950/15 text-stone-900"
            : "bg-white/[0.08] text-stone-400"
        }">${count}</span>
      `;

      button.addEventListener("click", () => {
        activeBase = base;
        renderFilters();
        renderDrinks();
      });

      filtersContainer.appendChild(button);
    });
  }

  function createDrinkCard(drink) {
    const accentColor = drink.corDestaque || "#E2C290";
    const hasImage = Boolean(drink.imagem);

    const flavorTagsHtml = drink.perfilSabor
      .map(
        (sabor) => `
        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getFlavorBadgeClass(
          sabor
        )}">
          ${escapeHtml(sabor)}
        </span>`
      )
      .join("");

    const ingredientsHtml = drink.ingredientes
      .map(
        (item) => `
        <li class="flex items-start gap-2.5 text-sm text-stone-300 leading-relaxed">
          <span class="mt-2 h-1.5 w-1.5 rounded-full shrink-0 opacity-90" style="background-color: ${escapeHtml(
            accentColor
          )};"></span>
          <span>${escapeHtml(item)}</span>
        </li>`
      )
      .join("");

    const mediaHeaderHtml = hasImage
      ? `
      <div class="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
        <img
          src="${escapeHtml(drink.imagem)}"
          alt="Drink ${escapeHtml(drink.nome)}"
          loading="lazy"
          class="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141418] via-[#141418]/15 to-black/20"></div>
        <span class="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] bg-black/60 text-stone-100 backdrop-blur-md border border-white/15">
          <span class="h-1.5 w-1.5 rounded-full" style="background-color: ${escapeHtml(
            accentColor
          )};"></span>
          ${escapeHtml(drink.baseAlcoolica)}
        </span>
      </div>`
      : `
      <div class="h-1 w-full opacity-90" style="background-color: ${escapeHtml(
        accentColor
      )};"></div>`;

    const fallbackBaseBadgeHtml = hasImage
      ? ""
      : `
      <div class="mb-3">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.14em] bg-white/[0.06] text-stone-200 border border-white/10">
          <span class="h-1.5 w-1.5 rounded-full" style="background-color: ${escapeHtml(
            accentColor
          )};"></span>
          ${escapeHtml(drink.baseAlcoolica)}
        </span>
      </div>`;

    const article = document.createElement("article");
    article.className =
      "group relative flex flex-col bg-[#141418] rounded-2xl border border-white/[0.08] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.7)] hover:border-[#E2C290]/35 hover:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.9)] transition-all duration-300 overflow-hidden";

    article.innerHTML = `
      ${mediaHeaderHtml}

      <div class="flex flex-col flex-1 p-5 sm:p-6 ${hasImage ? "pt-4 sm:pt-5" : ""}">
        ${fallbackBaseBadgeHtml}

        <h2 class="font-display text-2xl font-semibold text-[#F6F2EA] tracking-tight">
          ${escapeHtml(drink.nome)}
        </h2>

        <p class="mt-2 text-sm text-stone-400 leading-relaxed">
          ${escapeHtml(drink.descricao)}
        </p>

        <div class="mt-4 flex flex-wrap gap-1.5" aria-label="Perfil de sabor">
          ${flavorTagsHtml}
        </div>

        <div class="mt-5 pt-5 border-t border-white/[0.07] flex-1">
          <h3 class="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E2C290]/80 mb-3">
            Ingredientes
          </h3>
          <ul class="space-y-2">
            ${ingredientsHtml}
          </ul>
        </div>

        ${
          drink.rendimento
            ? `
        <div class="mt-5 pt-4 border-t border-white/[0.07] flex items-center gap-2 text-xs text-stone-400">
          <svg class="w-4 h-4 text-[#E2C290]/75 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0 1 12 15a9.065 9.065 0 0 0-6.23-.693L5 14.5m14.8.8 1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0 1 12 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
          </svg>
          <span><strong class="font-medium text-stone-200">Rendimento:</strong> ${escapeHtml(
            drink.rendimento
          )}</span>
        </div>`
            : ""
        }
      </div>
    `;

    return article;
  }

  function renderDrinks() {
    const filtered = getFilteredDrinks();
    drinksGrid.innerHTML = "";

    const totalText =
      filtered.length === 1
        ? "1 drink encontrado"
        : `${filtered.length} drinks encontrados`;
    resultsCount.textContent = totalText;

    if (filtered.length === 0) {
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    const fragment = document.createDocumentFragment();
    filtered.forEach((drink) => fragment.appendChild(createDrinkCard(drink)));
    drinksGrid.appendChild(fragment);
  }

  searchInput.addEventListener("input", (event) => {
    searchQuery = event.target.value;
    clearSearchBtn.classList.toggle("hidden", searchQuery.length === 0);
    renderDrinks();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    searchInput.focus();
    renderDrinks();
  });

  document.getElementById("reset-filters").addEventListener("click", () => {
    activeBase = "Todos";
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderFilters();
    renderDrinks();
  });

  renderFilters();
  renderDrinks();
})();
