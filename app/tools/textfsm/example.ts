export const example = {
  text: "Interface    Status\nGi0/1        up\nGi0/2        down\nGi0/3        up",
  template: [
    "Value INTERFACE (\\S+)",
    "Value STATUS (up|down)",
    "",
    "Start",
    "  ^\${INTERFACE}\\s+\${STATUS}$$ -> Record",
    "",
  ].join("\n"),
};
