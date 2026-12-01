const string = (value) => value;
const number = (value, scale = 1, unit = "°C") =>
  `${value / 10 ** scale}${unit}`;

export const PROPERTY_CONFIG = {
  thermostat: {
    mode: { type: "value", format: string },
    sensor_choose: { type: "value", format: string },
    temp_set: { type: "value", format: number },
    temp_correction: { type: "value", format: number },
    temp_current: { type: "value", format: number, editable: false },
    upper_temp: { type: "value", format: number },
    lower_temp: { type: "value", format: number },
    Temp_dif: { type: "value", format: number },
    frost: { type: "bool" },
    child_lock: { type: "bool" },
    switch: { type: "bool" },
  },
  waterValveController: {
    switch: { type: "bool" },
    use_time: { type: "value" },
    alarm: { type: "bool" },
    cleaning: { type: "bool" },
    journal: { type: "navigate", action: "journal" },
    sensors: { type: "navigate", action: "sensors" },
  },
};
