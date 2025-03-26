export enum DeviceTypeEnum {
  Desktop = "desktop",
  Smartphone = "smartphone",
  Tablet = "tablet",
  Television = "television",
  SmartDisplay = "smart display",
  Camera = "camera",
  Car = "car",
  Console = "console",
  PortableMediaPlayer = "portable media player",
  Phablet = "phablet",
  Wearable = "wearable",
  SmartSpeaker = "smart speaker",
  FeaturePhone = "feature phone",
  Peripheral = "peripheral",
}

export const deviceTypeTranslations: Record<DeviceTypeEnum, string> = {
  [DeviceTypeEnum.Desktop]: "Настольный компьютер",
  [DeviceTypeEnum.Smartphone]: "Смартфон",
  [DeviceTypeEnum.Tablet]: "Планшет",
  [DeviceTypeEnum.Television]: "Телевизор",
  [DeviceTypeEnum.SmartDisplay]: "Умный дисплей",
  [DeviceTypeEnum.Camera]: "Камера",
  [DeviceTypeEnum.Car]: "Автомобиль",
  [DeviceTypeEnum.Console]: "Игровая консоль",
  [DeviceTypeEnum.PortableMediaPlayer]: "Портативный медиаплеер",
  [DeviceTypeEnum.Phablet]: "Фаблет",
  [DeviceTypeEnum.Wearable]: "Носимое устройство",
  [DeviceTypeEnum.SmartSpeaker]: "Умная колонка",
  [DeviceTypeEnum.FeaturePhone]: "Кнопочный телефон",
  [DeviceTypeEnum.Peripheral]: "Периферийное устройство",
};

export type DeviceType = keyof typeof DeviceTypeEnum;
