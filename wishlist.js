/* BILD wish list: the ONE place to edit the list.
   Both donate.html (daytime) and dusk/donate.html read from here.

   Every item below is an EXAMPLE for Myst and Tamsin to replace.
   Costs are rough placeholder guesses, not quotes.

   Fields:
     name     what it is
     why      one or two sentences on why it matters
     cost     rough total in dollars (or null if unknown)
     raised   dollars given so far (example numbers)
     unit     optional, e.g. "per set" when people can give one of many
     tag      short category label
     top      true = show the "Most needed" badge
*/
var BILD_WISHES = [
  { name: "Shade for the outdoor classroom", tag: "Teaching space", top: true,
    why: "Shade sails and posts over the gathering circle. Desert sun ends outdoor sessions by late morning; shade gives the afternoon back.",
    cost: 1500, raised: 620 },
  { name: "Solar battery bank", tag: "Off-grid power", top: true,
    why: "Keeps lights, Wi-Fi and the kitchen fridge running through the night without a generator.",
    cost: 3000, raised: 900 },
  { name: "Rainwater catchment tank", tag: "Water",
    why: "Catches the rare monsoon rains off the ranch-house roof to water native plantings.",
    cost: 800, raised: 0 },
  { name: "Composting toilet for camp", tag: "Camping",
    why: "Lets more guests camp under the dark sky, with no water or septic needed.",
    cost: 1800, raised: 250 },
  { name: "Safari tent bedding set", tag: "Camping", unit: "per set, need 6",
    why: "A cot, sleeping pad and wool blankets. Six sets outfit every tent for a full cohort.",
    cost: 150, raised: 0 },
  { name: "Dark Sky telescope", tag: "Gatherings",
    why: "For star nights under protected International Dark Sky. Guests can look past the Milky Way.",
    cost: 700, raised: 0 },
  { name: "Native plant restoration", tag: "The land", unit: "per plant",
    why: "Ironwood, ocotillo and wildflower nursery stock to heal old farm scars on the land.",
    cost: 25, raised: 0 },
  { name: "A BILD Fellowship seat", tag: "People", top: true,
    why: "Covers a Living Design Lab seat for someone doing meaningful work who couldn't otherwise afford it.",
    cost: null, raised: 0 }
];

/* Things people can give, lend, or do instead of money (also examples). */
var BILD_INKIND = [
  "Folding tables and chairs",
  "Hand tools: shovels, rakes, pruners, wheelbarrows",
  "A utility trailer or truck to borrow",
  "Camp kitchen gear",
  "Volunteer days: carpentry, solar, plumbing",
  "Skills: photography, grant writing, web help"
];

/* ---- Rendering (no need to edit below this line) ---- */
(function () {
  function money(n) { return "$" + n.toLocaleString("en-US"); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function render() {
    var list = document.getElementById("wish-list");
    if (list) {
      list.innerHTML = BILD_WISHES.map(function (w, i) {
        var pct = w.cost ? Math.min(100, Math.round((w.raised / w.cost) * 100)) : 0;
        var costLine = w.cost ? money(w.cost) + (w.unit ? " <small>" + esc(w.unit) + "</small>" : "") : "Cost to be set";
        var bar = (w.cost && !w.unit)
          ? '<div class="wish-bar" role="img" aria-label="' + pct + ' percent funded"><span style="width:' + pct + '%"></span></div>' +
            '<p class="wish-raised">' + money(w.raised) + " of " + money(w.cost) + " raised (example)</p>"
          : "";
        return '<article class="wish">' +
          '<div class="wish-top"><span class="wish-tag">' + esc(w.tag) + "</span>" + (w.top ? '<span class="wish-hot">Most needed</span>' : "") + "</div>" +
          "<h3>" + esc(w.name) + "</h3>" +
          "<p>" + esc(w.why) + "</p>" +
          '<p class="wish-cost">' + costLine + "</p>" + bar +
          '<button type="button" class="wish-give" data-i="' + i + '">Give toward this</button>' +
          "</article>";
      }).join("");
    }
    var kind = document.getElementById("inkind-list");
    if (kind) kind.innerHTML = BILD_INKIND.map(function (k) { return "<li>" + esc(k) + "</li>"; }).join("");

    var giveFor = document.getElementById("give-for");
    var note = document.getElementById("give-note");
    var amt = document.getElementById("give-amount");

    document.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest(".wish-give") : null;
      if (b && giveFor) {
        var w = BILD_WISHES[+b.getAttribute("data-i")];
        giveFor.value = w.name;
        if (amt && w.cost) amt.value = Math.min(w.cost, Math.max(25, w.cost - w.raised));
        Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (x) { x.setAttribute("aria-pressed", x.getAttribute("data-amt") === amt.value); });
        document.getElementById("give").scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var c = e.target.closest ? e.target.closest(".chip") : null;
      if (c && amt) {
        amt.value = c.getAttribute("data-amt");
        Array.prototype.forEach.call(document.querySelectorAll(".chip"), function (x) { x.setAttribute("aria-pressed", x === c); });
      }
    });

    var form = document.getElementById("give-form");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var a = parseInt(amt.value, 10);
      note.hidden = false;
      note.textContent = "Preview only, no money moves here. On the real site this button would open a secure checkout for " +
        (a > 0 ? money(a) : "your gift") + (giveFor.value ? ' toward "' + giveFor.value + '"' : " to wherever it's needed most") + ".";
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
})();
