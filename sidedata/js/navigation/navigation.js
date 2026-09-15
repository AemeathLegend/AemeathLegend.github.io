import {
  CreatorMode,
} from "../config/creator.js";

/**
 * function for opening the pack simulator page(packsimulator.html)
 */
export function openpacksimulator() {
  sessionStorage.setItem("CreatorMode", JSON.stringify(CreatorMode));
  window.location.href = "../packsimulator.html";
}

/**
 * function for opening the main html-page(index.html)
 */
export function backtomainmenu() {
  sessionStorage.setItem("CreatorMode", JSON.stringify(CreatorMode));
  window.location.href = "../index.html";
}