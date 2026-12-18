"use strict";

// Add new calculators here. The menu is sorted by its visible labels.
{
  const calculators = [
    ["adult-adhd-screen", "Adult ADHD screening"],
    ["bmi", "Body mass index"],
    ["eds", "hEDS criteria"],
    ["framingham", "Framingham risk"],
    ["HbA1c-interpretation", "HbA1c interpretation"],
    ["kfre", "Kidney failure risk"],
    ["peds-pain-meds", "Pediatric pain and fever medication doses"],
    ["preg-calc", "Pregnancy dating"],
    ["pots", "Serial blood pressure and heart rate tabulation."],
    ["strep-score", "Strep throat screening"]
  ];
  const list = document.querySelector(".calculator-menu ul");
  if (list) {
    const current = location.pathname.replace(/(?:index\.html)?\/?$/, "/");
    const items = calculators.sort((a,b) => a[1].localeCompare(b[1], "en-CA"))
      .map(([route,label]) => {
        const item = document.createElement("li");
        const anchor = document.createElement("a");
        anchor.href = "../" + route + "/";
        anchor.textContent = label;
        if (anchor.pathname === current) anchor.setAttribute("aria-current","page");
        item.append(anchor);
        return item;
      });
    list.replaceChildren(...items);
  }
}
