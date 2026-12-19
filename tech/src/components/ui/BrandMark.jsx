import { LogoWordmark } from '../brand/LogoMark';

export function BrandMark({ theme = 'light', size = 'md', showTag = false }) {
  const config = {
    sm: { iconWidth: 24, fontSize: 17 },
    md: { iconWidth: 30, fontSize: 19 },
    lg: { iconWidth: 48, fontSize: 26 },
  };
  const c = config[size] || config.md;
  return (
    <LogoWordmark
      theme={theme}
      iconWidth={c.iconWidth}
      fontSize={c.fontSize}
      showTag={showTag}
    />
  );
}
