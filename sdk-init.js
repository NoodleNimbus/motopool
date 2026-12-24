window.SDK_OPTIONS = {
  gameId: "mim4uot21hygwai6uek2u1t2ovb3lkzd",
  onEvent: function (event) {
    switch (event.name) {
      case "SDK_GAME_START":
        document.getElementById("content").dispatchEvent(new Event("SDK_GAME_START"));
        break;
      case "SDK_GAME_PAUSE":
        document.getElementById("content").dispatchEvent(new Event("SDK_GAME_PAUSE"));
        break;
      case "SDK_READY":
        console.log("SDK_READY");
        break;
    }
  }
};

(function (a, b, c) {
  var d = a.getElementsByTagName(b)[0];
  if (!a.getElementById(c)) {
    var s = a.createElement(b);
    s.id = c;
    s.src = "https://cdn.jsdelivr.net/gh/st39/sdk@main/sdk.js";
    d.parentNode.insertBefore(s, d);
  }
})(document, "script", "gamemonetize-sdk");
