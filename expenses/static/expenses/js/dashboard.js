(() => {
  "use strict";
  const root = document.querySelector("[data-dashboard]");
  if (!root) return;

  const records = Array.from(root.querySelectorAll("[data-expense-record]")).map((node) => ({
    amount: Number(node.dataset.amount || 0),
    date: node.dataset.date || "",
    category: node.dataset.category || "Uncategorized"
  })).filter((item) => Number.isFinite(item.amount) && item.date);

  const money = (value) => new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0
  }).format(value || 0);

  const now = new Date();
  const sameMonth = (date) => date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
  const total = records.reduce((sum, item) => sum + item.amount, 0);
  const monthRecords = records.filter((item) => sameMonth(new Date(item.date + "T00:00:00")));
  const monthTotal = monthRecords.reduce((sum, item) => sum + item.amount, 0);
  const average = records.length ? total / records.length : 0;

  const setText = (selector, value) => {
    const node = root.querySelector(selector);
    if (node) node.textContent = value;
  };
  setText("[data-total-expenses]", money(total));
  setText("[data-month-expenses]", money(monthTotal));
  setText("[data-record-count]", String(records.length));
  setText("[data-average-expense]", money(average));
  setText("[data-category-total]", money(total));
  setText("[data-month-label]", now.toLocaleDateString("en-IN", { month: "long", year: "numeric" }));

  const buckets = [];
  for (let offset = 5; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    buckets.push({
      key: date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0"),
      label: date.toLocaleDateString("en-IN", { month: "short" }),
      total: 0
    });
  }
  records.forEach((item) => {
    const bucket = buckets.find((month) => month.key === item.date.slice(0, 7));
    if (bucket) bucket.total += item.amount;
  });

  const chart = root.querySelector("[data-spending-chart]");
  if (chart) {
    const max = Math.max.apply(null, buckets.map((month) => month.total).concat([1]));
    chart.innerHTML = buckets.map((month, index) => {
      const height = month.total ? Math.max(5, (month.total / max) * 100) : 3;
      return '<div class="bar-column"><div class="bar-track"><div class="bar-fill" style="height:' +
        height + '%;animation-delay:' + (index * 55) + 'ms" title="' + money(month.total) +
        '"></div></div><span class="bar-label">' + month.label + '</span></div>';
    }).join("");
  }

  const palette = ["#91b8ff", "#65d6ad", "#ff9eaa", "#c1a8ff", "#f3c477", "#78cbd7"];
  const categoryTotals = new Map();
  records.forEach((item) => categoryTotals.set(item.category, (categoryTotals.get(item.category) || 0) + item.amount));
  const categories = Array.from(categoryTotals.entries()).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const donut = root.querySelector("[data-category-donut]");
  const legend = root.querySelector("[data-category-legend]");

  if (donut && categories.length && total > 0) {
    let cursor = 0;
    const stops = categories.map((entry, index) => {
      const start = cursor;
      cursor += (entry[1] / total) * 360;
      return palette[index % palette.length] + " " + start + "deg " + cursor + "deg";
    });
    donut.style.background = "conic-gradient(" + stops.join(",") + ")";
  }

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  if (legend) {
    legend.innerHTML = categories.length
      ? categories.map((entry, index) =>
          '<div class="category-legend-item"><span class="category-dot" style="--category-color:' +
          palette[index % palette.length] + '"></span><span title="' + escapeHtml(entry[0]) +
          '">' + escapeHtml(entry[0]) + '</span><strong>' + money(entry[1]) + '</strong></div>'
        ).join("")
      : '<div class="transaction-empty">No category data yet.</div>';
  }

  const search = root.querySelector("[data-transaction-search]");
  const rows = Array.from(root.querySelectorAll("[data-transaction-row]"));
  const count = root.querySelector("[data-visible-count]");
  if (search) {
    search.addEventListener("input", () => {
      const query = search.value.trim().toLocaleLowerCase();
      let visible = 0;
      rows.forEach((row) => {
        const match = row.textContent.toLocaleLowerCase().includes(query);
        row.hidden = !match;
        if (match) visible += 1;
      });
      if (count) count.textContent = visible + " transaction" + (visible === 1 ? "" : "s");
    });
  }
})();