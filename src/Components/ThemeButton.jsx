
import "../index.css";
import useTheme from '../contexts/theme';

function ThemeButton() {
  const { themeMode, lightTheme, darkTheme } = useTheme();

  const onChangeBtn = () => {
    if (themeMode === "dark") {
      lightTheme();
    } else {
      darkTheme();
    }
  };

  return (
    <button
      type="button"
      className="mb-10"
      onClick={onChangeBtn}
    >
      Change Theme
    </button>
  );
}

export default ThemeButton;
