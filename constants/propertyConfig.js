const string = (value) => value;
const tenths = (value) => `${value / 10}°C`;
const integer = (value) => `${value}°C`;

export const PROPERTY_CONFIG = {
  thermostat: {
    mode: { type: "value", format: string },
    sensor_choose: { type: "value", format: string },
    temp_set: { type: "value", format: tenths },
    temp_correction: { type: "value", format: tenths },
    temp_current: { type: "value", format: tenths, editable: false },
    upper_temp: { type: "value", format: integer },
    lower_temp: { type: "value", format: integer },
    Temp_dif: { type: "value", format: integer },
    frost: { type: "bool" },
    child_lock: { type: "bool" },
    switch: { type: "bool" },
  },
  waterValveController: {
    use_time: { type: "value" },
    alarm: { type: "bool" },
    cleaning: { type: "bool" },
    journal: { type: "navigate", action: "journal" },
    sensors: { type: "navigate", action: "sensors" },
  },
};
