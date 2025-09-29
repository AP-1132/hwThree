export function changePage(pageName) {
  console.log(`Changing to page: ${pageName}`);
  if (pageName === "") {
    $.get("pages/home.html", (data) => {
      $("#app").html(data);
    });
  } else {
    $.get("pages/" + pageName + ".html", (data) => {
      $("#app").html(data);
    });
  }
}
