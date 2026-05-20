(function preserveMockMode(global) {
  var params = new URLSearchParams(global.location.search);
  if (params.get("mock") !== "1") {
    return;
  }

  Array.prototype.forEach.call(document.querySelectorAll("a[href$='.html']"), function addMockParam(link) {
    var url = new URL(link.getAttribute("href"), global.location.href);
    url.searchParams.set("mock", "1");
    link.href = url.pathname.split("/").pop() + url.search;
  });
})(window);
