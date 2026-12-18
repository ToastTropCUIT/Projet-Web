let theme = "dark";
let root = document.querySelector(":root");
let rootvars = getComputedStyle(root);
let themeVars = [
  "--fond-clair",
  "--fond-sombre",
  "--fond",
  "--ring-track",
  "--ring-fill",
  "--text",
  "--label",
  "--width: 70%",
  "--button_background",
  "--button_box",
];
let darkTheme = [];
themeVars.forEach((element) => {
  darkTheme.push(rootvars.getPropertyValue(element));
});

let lightTheme = [
  "#b2bfde",
  "#a0abcf",
  "#70789e",
  "rgba(0, 0, 0, 0.18)",
  "#000000",
  "#000000",
  "rgba(0, 0, 0, 0.75)",
  "#8d98be",
  "#6d789b",
  "",
];

let burgerDisplay = document.getElementsByClassName("liens");

function themechange() {
  if (theme == "light") {
    for (let i = 0; i < themeVars.length; i++) {
      root.style.setProperty(themeVars[i], darkTheme[i]);
    }
    theme = "dark";
  } else {
    for (let i = 0; i < themeVars.length; i++) {
      root.style.setProperty(themeVars[i], lightTheme[i]);
    }
    theme = "light";
  }
}

function toggleNavMenu() {
  console.log(burgerDisplay[0].style);
  if (root.style.getPropertyValue("--boxvisibility") == "none")
    root.style.setProperty("--boxvisibility","block")
  else {
    root.style.setProperty("--boxvisibility","none")
  }
}
