/* ===== FSB Toolkit — логика ===== */
(function () {
  "use strict";

  /* ---- Переключение вкладок ---- */
  const nav = document.getElementById("nav");
  const tabs = document.querySelectorAll(".tab");

  nav.addEventListener("click", function (e) {
    const btn = e.target.closest(".nav-btn");
    if (!btn) return;

    const target = btn.dataset.tab;

    nav.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b === btn));
    tabs.forEach(t => t.classList.toggle("active", t.id === "tab-" + target));

    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---- Задания ---- */
  const STORE_KEY = "fsb-toolkit-tasks";
  const form = document.getElementById("taskForm");
  const input = document.getElementById("taskInput");
  const priority = document.getElementById("taskPriority");
  const list = document.getElementById("taskList");
  const empty = document.getElementById("taskEmpty");
  let tasks = [];
  let filter = "all";

  function loadTasks() {
    try {
      tasks = JSON.parse(localStorage.getItem(STORE_KEY)) || [];
    } catch (_) {
      tasks = [];
    }
  }

  function saveTasks() {
    localStorage.setItem(STORE_KEY, JSON.stringify(tasks));
  }

  function renderTasks() {
    list.innerHTML = "";
    const shown = tasks.filter(function (t) {
      if (filter === "active") return !t.done;
      if (filter === "done") return t.done;
      return true;
    });

    if (shown.length === 0) {
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    shown.forEach(function (t) {
      const li = document.createElement("li");
      li.className = "task-item pri-" + t.priority + (t.done ? " done" : "");

      const check = document.createElement("input");
      check.type = "checkbox";
      check.className = "task-check";
      check.checked = !!t.done;
      check.title = "Отметить выполненным";
      check.addEventListener("change", function () {
        t.done = check.checked;
        saveTasks();
        renderTasks();
      });

      const main = document.createElement("div");
      main.className = "task-main";
      const name = document.createElement("div");
      name.className = "task-name";
      name.textContent = t.name;
      const meta = document.createElement("div");
      meta.className = "task-meta";
      const priLabel = { normal: "Обычный", high: "Высокий", critical: "Критический" }[t.priority] || t.priority;
      meta.textContent = priLabel + " · " + new Date(t.created).toLocaleString("ru-RU");
      main.appendChild(name);
      main.appendChild(meta);

      const del = document.createElement("button");
      del.className = "task-del";
      del.textContent = "✕";
      del.title = "Удалить";
      del.addEventListener("click", function () {
        tasks = tasks.filter(x => x.id !== t.id);
        saveTasks();
        renderTasks();
      });

      li.appendChild(check);
      li.appendChild(main);
      li.appendChild(del);
      list.appendChild(li);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    tasks.unshift({
      id: "t_" + Date.now() + "_" + Math.random().toString(36).slice(2, 8),
      name: name,
      priority: priority.value,
      done: false,
      created: Date.now()
    });
    input.value = "";
    saveTasks();
    renderTasks();
  });

  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
      filter = chip.dataset.filter;
      renderTasks();
    });
  });

  loadTasks();
  renderTasks();

  /* ---- Копирование бланков ---- */
  const COPY_TEXT = {
    rap: "РАПОРТ\nОт: [Ваше имя / звание]\nК: [Начальнику отдела]\nТема: [Кратко суть]\n\nСообщение:\n[Описание события, действия, результат]\n\nПриложение: [список, если есть]\n\n[ФИО, звание, дата]",
    zayavka: "ЗАЯВКА В ФСБ\nИмя персонажа:\nВозраст:\nСтартовый сервер:\nКраткая биография:\nМотивация:\nОпыт RP (если есть):\nРекомендации (если есть):",
    sredstva: "ЗАПРОС НА СПЕЦСРЕДСТВА\nСотрудник: [ФИО / звание]\nЗапрос: [Прослушка / Маячок / Таран / …]\nОснование:\nСрок:\nДокументы: [да / нет]",
    protokol: "ПРОТОКОЛ ЗАДЕРЖАНИЯ\nДата / время:\nМесто:\nЗадержанный:\nОснование:\nСвидетели:\nДействия:\nПередано: [куда]"
  };

  document.querySelectorAll(".btn.copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.dataset.copy;
      const text = COPY_TEXT[key];
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          flash(btn, "Готово ✓");
        }).catch(function () {
          fallbackCopy(text, btn);
        });
      } else {
        fallbackCopy(text, btn);
      }
    });
  });

  function fallbackCopy(text, btn) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); flash(btn, "Готово ✓"); }
    catch (_) { flash(btn, "Не скопировалось"); }
    document.body.removeChild(ta);
  }

  function flash(btn, msg) {
    const old = btn.textContent;
    btn.textContent = msg;
    setTimeout(function () { btn.textContent = old; }, 1400);
  }
})();
