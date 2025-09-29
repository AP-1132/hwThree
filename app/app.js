import { changePage } from "../model/model.js";

function initListeners() {}

function route() {
  let hastTag = window.location.hash;
  let pageID = hastTag.replace("#", "");
  changePage(pageID);
}

function initRouting() {
  $(window).on("hashchange", route);
  route();
}

$(document).ready(function () {
  initRouting();
  initListeners();
});
