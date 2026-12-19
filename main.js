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

function Opentabs(evt, tabname) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(tabname).style.display = "block";
  evt.currentTarget.className += " active";
}

function openPrimary(evt, tabname) {
  // Declare all variables
  var i, tabcontent, tablinks;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(tabname).style.display = "block";
  evt.currentTarget.className += " active";
} 

function toggleNavMenu() {
  document.querySelector(".liens").classList.toggle("ouvert");
}
