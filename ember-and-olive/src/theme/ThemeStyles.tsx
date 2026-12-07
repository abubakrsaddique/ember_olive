import { theme } from "./theme";
import { themeToCssVariables } from "./css-variables";

export function ThemeStyles() {
  return (
    <style
      id="theme-variables"
      dangerouslySetInnerHTML={{ __html: themeToCssVariables(theme) }}
    />
  );
}
