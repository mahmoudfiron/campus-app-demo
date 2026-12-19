const ISRAEL_TIME_ZONE = "Asia/Jerusalem";

const homeScreen = document.querySelector("#homeScreen");
const cardScreen = document.querySelector("#cardScreen");
const israelTime = document.querySelector("#israelTime");
const israelDate = document.querySelector("#israelDate");

function showScreen(screen) {
  homeScreen.classList.toggle("is-active", screen === "home");
  cardScreen.classList.toggle("is-active", screen === "card");
}

function partsFor(formatter, date) {
  return Object.fromEntries(
    formatter.formatToParts(date).map((part) => [part.type, part.value]),
  );
}

function updateIsraelClock() {
  const now = new Date();
  const time = partsFor(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: ISRAEL_TIME_ZONE,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }),
    now,
  );
  const date = partsFor(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: ISRAEL_TIME_ZONE,
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }),
    now,
  );

  israelTime.textContent = `${time.hour.split("").join(" ")} : ${time.minute
    .split("")
    .join(" ")} : ${time.second.split("").join(" ")}`;
  israelDate.textContent = `${date.day}-${date.month}-${date.year}`;
}

homeScreen.addEventListener("click", () => showScreen("card"));
document.querySelector(".back-button").addEventListener("click", () => showScreen("home"));

updateIsraelClock();
setInterval(updateIsraelClock, 1000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
